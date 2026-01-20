
import React, { useState, useEffect } from 'react';
import { Team, MatchContext, PredictionResult, Language, TeamData, BacktestResult, Odds, HeatmapPoint, LeagueTableEntry, League, Fixture, Bet, AppSettings, ManagerProfile } from './types';
import { 
  INITIAL_CONTEXT, 
  BUNDESLIGA_1_TEAMS, BUNDESLIGA_2_TEAMS, 
  PREMIER_LEAGUE_TEAMS, CHAMPIONSHIP_TEAMS,
  LA_LIGA_TEAMS, SERIE_A_TEAMS, LIGUE_1_TEAMS,
  CHAMPIONS_LEAGUE_TEAMS, DFB_POKAL_TEAMS,
  TEAM_COLORS
} from './constants';
import { TRANSLATIONS, getWeatherOptions } from './translations';
import { generatePrediction } from './services/geminiService';
import { fetchHistoricalMatch, fetchOdds, fetchHeatmapData, fetchLeagueTable, fetchCurrentMatchday } from './services/mockApiService';
import MatchSelector from './components/MatchSelector';
import ContextPanel from './components/ContextPanel';
import ResultsPanel from './components/ResultsPanel';
import LiveAssistant from './components/LiveAssistant';
import BacktestingPanel from './components/BacktestingPanel';
import DocumentationModal from './components/DocumentationModal';
import ScenarioPanel from './components/ScenarioPanel';
import SocialShareModal from './components/SocialShareModal';
import StandingsPanel from './components/StandingsPanel';
import FixturesPanel from './components/FixturesPanel';
import MatchdayAnalysisPanel from './components/MatchdayAnalysisPanel';
import Footer from './components/Footer';
import BettingDashboard from './components/BettingDashboard';
import BettingSlip from './components/BettingSlip';
import Tooltip from './components/Tooltip';
import TransferScoutPanel from './components/TransferScoutPanel';
import SettingsModal from './components/SettingsModal';
import MobileNav from './components/MobileNav';
import { BrainCircuit, RotateCcw, Languages, FlaskConical, LayoutDashboard, CircleHelp, Power, Grid, Wallet, Radar, Settings, Award, Mic } from 'lucide-react';

type Mode = 'predict' | 'backtest' | 'matchday' | 'portfolio' | 'scout';

const App: React.FC = () => {
  const [booting, setBooting] = useState(true);
  const [bootStep, setBootStep] = useState(0);

  const [language, setLanguage] = useState<Language>('de');
  const [mode, setMode] = useState<Mode>('predict');
  const [currentLeague, setCurrentLeague] = useState<League>('bundesliga1');
  
  // App Settings
  const [settings, setSettings] = useState<AppSettings>({
      audioEnabled: true,
      animationsEnabled: true,
      defaultStake: 10,
      themeMode: 'dark'
  });
  const [showSettings, setShowSettings] = useState(false);

  const [homeTeam, setHomeTeam] = useState<Team>(Team.Dortmund);
  const [awayTeam, setAwayTeam] = useState<Team>(Team.Mainz);
  
  // Data from API
  const [homeData, setHomeData] = useState<TeamData | null>(null);
  const [awayData, setAwayData] = useState<TeamData | null>(null);
  const [leagueTable, setLeagueTable] = useState<LeagueTableEntry[]>([]);
  const [fixtures, setFixtures] = useState<Fixture[]>([]);

  const [context, setContext] = useState<MatchContext>({
    ...INITIAL_CONTEXT,
    weather: getWeatherOptions('de')[0]
  });
  
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [odds, setOdds] = useState<Odds | null>(null);
  const [heatmap, setHeatmap] = useState<HeatmapPoint[]>([]);

  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showLive, setShowLive] = useState(false);
  const [showDocs, setShowDocs] = useState(false);
  const [showSocial, setShowSocial] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- BETTING STATE ---
  const [bankroll, setBankroll] = useState(() => {
      const saved = localStorage.getItem('bap_bankroll');
      return saved ? parseFloat(saved) : 1000.00;
  });
  
  const [bets, setBets] = useState<Bet[]>(() => {
      const saved = localStorage.getItem('bap_bets');
      return saved ? JSON.parse(saved) : [];
  });
  
  const [currentSlip, setCurrentSlip] = useState<Partial<Bet> | null>(null);

  // --- MANAGER PROFILE ---
  const [managerProfile, setManagerProfile] = useState<ManagerProfile>(() => {
      const saved = localStorage.getItem('bap_profile');
      return saved ? JSON.parse(saved) : { level: 1, xp: 0, xpNextLevel: 100, badges: [] };
  });

  const t = TRANSLATIONS[language];

  // Splash Screen Effect
  useEffect(() => {
    const steps = [
        () => setBootStep(1), // Init Core
        () => setBootStep(2), // Connect Mock API
        () => setBootStep(3), // Calibrate Gemini
        () => { setBooting(false); } // Ready
    ];

    steps.forEach((step, i) => {
        setTimeout(step, 800 * (i + 1));
    });
  }, []);

  // PERSISTENCE EFFECT
  useEffect(() => {
      if (!booting) {
          localStorage.setItem('bap_bankroll', bankroll.toString());
          localStorage.setItem('bap_bets', JSON.stringify(bets));
          localStorage.setItem('bap_profile', JSON.stringify(managerProfile));
      }
  }, [bankroll, bets, managerProfile, booting]);

  useEffect(() => {
    const opts = getWeatherOptions(language);
    setContext(prev => ({ ...prev, weather: opts[0] }));
  }, [language]);

  // Handle League Switching
  useEffect(() => {
    const switchLeague = async () => {
        // Determine team list for new league
        let teams: Team[] = BUNDESLIGA_1_TEAMS;
        switch(currentLeague) {
            case 'bundesliga1': teams = BUNDESLIGA_1_TEAMS; break;
            case 'bundesliga2': teams = BUNDESLIGA_2_TEAMS; break;
            case 'premierLeague': teams = PREMIER_LEAGUE_TEAMS; break;
            case 'championship': teams = CHAMPIONSHIP_TEAMS; break;
            case 'laLiga': teams = LA_LIGA_TEAMS; break;
            case 'serieA': teams = SERIE_A_TEAMS; break;
            case 'ligue1': teams = LIGUE_1_TEAMS; break;
            case 'championsLeague': teams = CHAMPIONS_LEAGUE_TEAMS; break;
            case 'dfbPokal': teams = DFB_POKAL_TEAMS; break;
        }

        // Default to first two teams to avoid mismatch
        setHomeTeam(teams[0]);
        setAwayTeam(teams[1]);
        
        // Reset results
        handleReset();

        // Load new table
        const table = await fetchLeagueTable(currentLeague);
        setLeagueTable(table);

        // Load fixtures
        const currentFixtures = await fetchCurrentMatchday(currentLeague);
        setFixtures(currentFixtures);
    };
    switchLeague();
  }, [currentLeague]);

  const handlePredict = async (currentContext = context) => {
    setLoading(true);
    setError(null);
    setPrediction(null);
    setOdds(null);
    setHeatmap([]);
    
    try {
      // Find standings info
      const homeRank = leagueTable.find(e => e.team === homeTeam);
      const awayRank = leagueTable.find(e => e.team === awayTeam);

      const enrichedContext = {
          ...currentContext,
          league: currentLeague,
          standings: homeRank && awayRank ? { home: homeRank, away: awayRank } : undefined
      };

      // Parallel fetch for Prediction, Odds, Heatmap
      const [predResult, oddsResult, heatmapResult] = await Promise.all([
        generatePrediction(homeTeam, awayTeam, enrichedContext, language),
        fetchOdds(homeTeam, awayTeam),
        fetchHeatmapData(homeTeam)
      ]);
      
      setPrediction(predResult);
      setOdds(oddsResult);
      setHeatmap(heatmapResult);

    } catch (e) {
      console.error(e);
      setError(t.app.error);
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioRun = (scenario: string) => {
    const newContext = { ...context, scenario };
    setContext(newContext);
    handlePredict(newContext);
  };

  const handleBacktest = async () => {
    setLoading(true);
    try {
        const enrichedContext = { ...context, league: currentLeague };
        const result = await generatePrediction(homeTeam, awayTeam, enrichedContext, language);
        const historical = await fetchHistoricalMatch(homeTeam, awayTeam, "2023-11-04");
        
        let probCorrect = 0;
        if (historical.actualResult === 'home') probCorrect = result.homeWinProb / 100;
        else if (historical.actualResult === 'away') probCorrect = result.awayWinProb / 100;
        else probCorrect = result.drawProb / 100;

        const brier = Math.pow(1 - probCorrect, 2);

        setBacktestResult({
            ...result,
            ...historical,
            brierScore: brier,
            matchDate: "2023-11-04"
        });

    } catch (e) {
        setError(t.app.error);
    } finally {
        setLoading(false);
    }
  };

  const handleReset = () => {
    setContext({
      ...INITIAL_CONTEXT,
      weather: getWeatherOptions(language)[0],
      league: currentLeague
    });
    setPrediction(null);
    setBacktestResult(null);
    setHomeData(null);
    setAwayData(null);
    setOdds(null);
    setHeatmap([]);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de');
  };

  const handleDataFetched = (h: any, a: any) => {
    setHomeData(h);
    setAwayData(a);
  };

  const handleMatchSelect = (h: Team, a: Team) => {
      setHomeTeam(h);
      setAwayTeam(a);
      setMode('predict'); // Force mode back to single predict if clicked
      handleReset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- BETTING HANDLERS ---
  const handleAddToSlip = (selection: 'home' | 'draw' | 'away') => {
      if (!odds) return;
      const oddValue = selection === 'home' ? odds.home : selection === 'draw' ? odds.draw : odds.away;
      const selectionName = selection === 'home' ? homeTeam : selection === 'away' ? awayTeam : 'Draw';
      
      setCurrentSlip({
          fixture: `${homeTeam} vs ${awayTeam}`,
          selection,
          selectionName,
          odds: oddValue,
          league: currentLeague
      });
  };

  const handlePlaceBet = (stake: number) => {
      if (!currentSlip || !currentSlip.odds) return;
      
      const newBet: Bet = {
          id: Date.now().toString(),
          fixture: currentSlip.fixture!,
          selection: currentSlip.selection!,
          selectionName: currentSlip.selectionName!,
          odds: currentSlip.odds!,
          stake: stake,
          potentialReturn: stake * currentSlip.odds!,
          status: 'open',
          timestamp: Date.now(),
          league: currentSlip.league!
      };

      setBankroll(prev => prev - stake);
      setBets([newBet, ...bets]);
      setCurrentSlip(null);
  };

  const handleSettleBet = (betId: string) => {
      const bet = bets.find(b => b.id === betId);
      if (!bet) return;

      const won = Math.random() > 0.5;
      
      setBets(prev => prev.map(b => b.id === betId ? { ...b, status: won ? 'won' : 'lost' } : b));
      if (won) {
          const profit = bet.potentialReturn - bet.stake;
          setBankroll(prev => prev + bet.potentialReturn);
          
          // Gain XP
          const xpGain = 50 + Math.floor(profit * 0.1);
          setManagerProfile(prev => {
              const newXP = prev.xp + xpGain;
              let newLevel = prev.level;
              let nextLevelXp = prev.xpNextLevel;
              
              if (newXP >= nextLevelXp) {
                  newLevel += 1;
                  nextLevelXp = Math.floor(nextLevelXp * 1.5);
              }
              
              return {
                  ...prev,
                  level: newLevel,
                  xp: newXP,
                  xpNextLevel: nextLevelXp
              }
          });
      }
  };

  // Dynamic Theme
  const activeColor = TEAM_COLORS[homeTeam] || '#10b981';

  // Render Splash Screen
  if (booting) {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden font-mono">
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black"></div>
             
             <div className="relative z-10 flex flex-col items-center gap-8">
                 <div className="relative">
                    <div className="w-24 h-24 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
                    <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400" size={40} />
                 </div>
                 
                 <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold text-white tracking-[0.2em] uppercase">Bundesliga AI <span className="text-emerald-500">v11.5</span></h1>
                    <div className="h-6">
                        <p className="text-emerald-400/80 text-sm animate-pulse">
                            {bootStep === 0 && "Initializing Core Systems..."}
                            {bootStep === 1 && "Connecting to Sports Data Grid..."}
                            {bootStep === 2 && "Calibrating Neural Models (Gemini 3.0)..."}
                            {bootStep === 3 && "Loading User Profile & Archives..."}
                        </p>
                    </div>
                 </div>

                 {/* Progress Bar */}
                 <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-emerald-500 transition-all duration-700 ease-out"
                        style={{ width: `${(bootStep / 3) * 100}%` }}
                    ></div>
                 </div>
             </div>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-24 md:pb-20 font-sans print:bg-white print:pb-0 selection:bg-emerald-500/30">
      {/* Dynamic Background Tint based on Home Team */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-5 transition-colors duration-1000 z-0"
        style={{background: `radial-gradient(circle at top left, ${activeColor}, transparent 70%)`}}
      ></div>

      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 print:hidden transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div 
                    className="p-2 rounded-lg border shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-colors duration-500"
                    style={{
                        backgroundColor: `${activeColor}20`, // 20% opacity
                        borderColor: `${activeColor}40`
                    }}
                >
                    <BrainCircuit size={24} style={{color: activeColor}} />
                </div>
                <div>
                    <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                        <span className="hidden sm:inline">{t.app.title}</span>
                        <span className="sm:hidden">Bundesliga AI</span>
                        <span className="text-[10px] bg-emerald-900/50 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">PRO</span>
                    </h1>
                    
                    {/* XP / Level Bar */}
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1">
                            <Award size={12} className="text-yellow-500" /> LVL {managerProfile.level}
                        </span>
                        <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400" 
                                style={{width: `${(managerProfile.xp / managerProfile.xpNextLevel) * 100}%`}}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden md:flex bg-slate-800/50 rounded-lg p-1 border border-slate-700/50 mr-2">
                <Tooltip content={t.app.tooltip_mode_predict}>
                    <button 
                        onClick={() => setMode('predict')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all font-medium ${mode === 'predict' ? 'bg-emerald-600/90 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <LayoutDashboard size={14} /> <span className="hidden lg:inline">{t.app.mode_predict}</span>
                    </button>
                </Tooltip>
                
                <Tooltip content={t.app.tooltip_mode_matchday}>
                    <button 
                        onClick={() => setMode('matchday')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all font-medium ${mode === 'matchday' ? 'bg-blue-600/90 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Grid size={14} /> <span className="hidden lg:inline">{t.app.mode_matchday}</span>
                    </button>
                </Tooltip>

                <Tooltip content={t.app.tooltip_mode_portfolio}>
                    <button 
                        onClick={() => setMode('portfolio')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all font-medium ${mode === 'portfolio' ? 'bg-yellow-600/90 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Wallet size={14} /> <span className="hidden lg:inline">{t.app.mode_portfolio}</span>
                    </button>
                </Tooltip>

                <Tooltip content={t.app.tooltip_mode_scout}>
                    <button 
                        onClick={() => setMode('scout')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all font-medium ${mode === 'scout' ? 'bg-purple-600/90 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Radar size={14} /> <span className="hidden lg:inline">{t.app.mode_scout}</span>
                    </button>
                </Tooltip>
              </div>

              {/* Global Voice Assistant Button */}
              <Tooltip content={t.results.live_button}>
                    <button 
                        onClick={() => setShowLive(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-3 py-2 rounded-lg border border-indigo-400/30 text-sm transition-all shadow-lg shadow-indigo-500/20 animate-in fade-in"
                    >
                        <Mic size={18} />
                    </button>
              </Tooltip>

               <Tooltip content={t.app.tooltip_settings}>
                    <button 
                        onClick={() => setShowSettings(true)}
                        className="hidden md:flex items-center gap-2 bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 px-3 py-2 rounded-lg border border-slate-700/50 text-sm transition-colors"
                    >
                        <Settings size={18} />
                    </button>
              </Tooltip>

               <Tooltip content={t.app.tooltip_help}>
                    <button 
                        onClick={() => setShowDocs(true)}
                        className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 px-3 py-2 rounded-lg border border-slate-700/50 text-sm transition-colors"
                    >
                        <CircleHelp size={18} />
                    </button>
              </Tooltip>

              <Tooltip content={t.app.tooltip_lang}>
                    <button 
                        onClick={toggleLanguage}
                        className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 px-3 py-2 rounded-lg border border-slate-700/50 text-sm transition-colors font-mono"
                    >
                        <Languages size={18} />
                        {language === 'de' ? 'DE' : 'EN'}
                    </button>
              </Tooltip>
              
            </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 print:block print:p-0 relative z-10">
        
        {/* Conditional Layout based on Mode */}
        {mode === 'portfolio' ? (
             <div className="lg:col-span-12 animate-slide-up" key="portfolio">
                 <BettingDashboard 
                    bankroll={bankroll}
                    bets={bets}
                    t={t.betting}
                    onSettleBet={handleSettleBet}
                 />
             </div>
        ) : mode === 'scout' ? (
            <div className="lg:col-span-12 animate-slide-up" key="scout">
                <TransferScoutPanel language={language} t={t.scout} />
            </div>
        ) : (
            <>
                {/* Left Column: Input */}
                <div className="lg:col-span-5 space-y-6 print:hidden">
                    <MatchSelector 
                        league={currentLeague}
                        setLeague={setCurrentLeague}
                        homeTeam={homeTeam} 
                        awayTeam={awayTeam} 
                        setHomeTeam={setHomeTeam} 
                        setAwayTeam={setAwayTeam}
                        t={t.match}
                    />
                    
                    {mode === 'predict' && (
                        <div className="space-y-6 animate-slide-up" key="predict-left">
                            {/* League Table Integration */}
                            {leagueTable.length > 0 && (
                                <StandingsPanel 
                                    table={leagueTable} 
                                    homeTeam={homeTeam} 
                                    awayTeam={awayTeam}
                                    t={t.standings}
                                />
                            )}

                            {/* Fixtures Panel */}
                            {fixtures.length > 0 && (
                                <FixturesPanel 
                                    fixtures={fixtures}
                                    onSelectMatch={handleMatchSelect}
                                    t={t.fixtures}
                                />
                            )}

                            <ContextPanel 
                                context={context} 
                                setContext={setContext}
                                t={t.context}
                                language={language}
                                homeTeam={homeTeam}
                                awayTeam={awayTeam}
                                onDataFetched={handleDataFetched}
                            />

                            {/* Scenario Panel */}
                            <ScenarioPanel 
                                onRecalculate={handleScenarioRun} 
                                loading={loading}
                                t={t.scenario || {}}
                            />

                            <div className="flex gap-4 sticky bottom-20 md:bottom-4 z-30">
                                <Tooltip content={t.app.tooltip_reset}>
                                    <button 
                                        onClick={handleReset}
                                        className="px-6 py-4 rounded-xl bg-slate-800/90 backdrop-blur text-slate-400 border border-slate-700 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-2"
                                    >
                                        <RotateCcw size={20} />
                                        <span className="hidden sm:inline">{t.app.reset}</span>
                                    </button>
                                </Tooltip>
                                <Tooltip content={t.app.tooltip_predict}>
                                    <button 
                                        onClick={() => handlePredict()}
                                        disabled={loading}
                                        className="flex-1 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-[0.98] border border-white/20 relative overflow-hidden group w-full"
                                        style={{
                                            background: `linear-gradient(135deg, ${activeColor}, ${activeColor}cc)`
                                        }}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <Power size={20} />}
                                            {loading ? t.app.loading : t.app.predict}
                                        </span>
                                        {/* Shiny effect */}
                                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                    </button>
                                </Tooltip>
                            </div>
                        </div>
                    )}
                    
                    {mode === 'backtest' && (
                        <div className="animate-slide-up" key="backtest-left">
                            <BacktestingPanel 
                                homeTeam={homeTeam}
                                awayTeam={awayTeam}
                                t={t.backtest}
                                onRunTest={handleBacktest}
                                lastPrediction={backtestResult}
                                loading={loading}
                            />
                        </div>
                    )}

                    {mode === 'matchday' && (
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 animate-slide-up" key="matchday-left">
                            <p className="text-slate-400 text-sm">
                                Use the Matchday Center on the right to simulate and track the entire weekend.
                            </p>
                        </div>
                    )}
                    
                    {error && (
                        <div className="p-4 bg-red-900/20 border border-red-800/50 rounded-lg text-red-200 text-sm animate-pulse">
                            ⚠️ {error}
                        </div>
                    )}
                </div>

                {/* Right Column: Output */}
                <div className="lg:col-span-7 print:w-full h-full">
                    {mode === 'predict' ? (
                        (prediction || loading) ? (
                            <ResultsPanel 
                                result={prediction} 
                                homeTeam={homeTeam} 
                                awayTeam={awayTeam} 
                                loading={loading}
                                onOpenLive={() => setShowLive(true)}
                                onShare={() => setShowSocial(true)}
                                t={t.results}
                                homeForm={homeData?.recentForm}
                                awayForm={awayData?.recentForm}
                                odds={odds}
                                heatmap={heatmap}
                                onAddToSlip={handleAddToSlip}
                            />
                        ) : (
                            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-600 bg-slate-900/20 rounded-xl border-2 border-dashed border-slate-800 p-8 text-center print:hidden animate-slide-up">
                                <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                                    <BrainCircuit size={40} style={{color: activeColor}} className="opacity-70" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-400 mb-2">{t.app.select_prompt}</h3>
                                <p className="text-sm text-slate-500 max-w-xs mx-auto">
                                    Wähle Teams, Liga und Kontext-Variablen aus, um die KI-Simulation zu starten.
                                </p>
                            </div>
                        )
                    ) : mode === 'matchday' ? (
                        <div className="animate-slide-up h-full" key="matchday-right">
                            <MatchdayAnalysisPanel 
                                fixtures={fixtures}
                                league={currentLeague}
                                language={language}
                                t={t}
                            />
                        </div>
                    ) : mode === 'backtest' && backtestResult ? (
                        <div className="animate-slide-up" key="backtest-right">
                            <ResultsPanel 
                                result={backtestResult} 
                                homeTeam={homeTeam} 
                                awayTeam={awayTeam} 
                                loading={loading}
                                onOpenLive={() => setShowLive(true)}
                                onShare={() => setShowSocial(true)}
                                t={t.results}
                                homeForm={homeData?.recentForm}
                                awayForm={awayData?.recentForm}
                                odds={odds}
                                heatmap={heatmap}
                                onAddToSlip={handleAddToSlip}
                            />
                        </div>
                    ) : (
                        // Empty state for backtest
                        <div className="h-full flex items-center justify-center text-slate-600">
                            <p>Select a date to backtest.</p>
                        </div>
                    )}
                </div>
            </>
        )}
      </main>

      <Footer t={t.footer} />
      <MobileNav mode={mode} setMode={setMode} setShowSettings={setShowSettings} t={t} />

      <LiveAssistant 
        isOpen={showLive} 
        onClose={() => setShowLive(false)} 
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        context={context}
        prediction={prediction}
        language={language}
        t={t.live}
      />
      
      <DocumentationModal 
        isOpen={showDocs}
        onClose={() => setShowDocs(false)}
        t={t}
      />

      <SocialShareModal 
        isOpen={showSocial}
        onClose={() => setShowSocial(false)}
        text={prediction?.socialPost || ""}
        t={t.social || {}}
      />
      
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)}
        settings={settings}
        setSettings={setSettings}
        t={t.settings}
      />
      
      {/* Betting Slip Overlay */}
      <BettingSlip 
        currentSlip={currentSlip} 
        onClear={() => setCurrentSlip(null)}
        onPlaceBet={handlePlaceBet}
        t={t.betting}
      />

    </div>
  );
};

export default App;
