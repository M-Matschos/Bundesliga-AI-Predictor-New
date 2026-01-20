
export enum Team {
  // Bundesliga 1
  Bayern = "FC Bayern München",
  Dortmund = "Borussia Dortmund",
  Leverkusen = "Bayer 04 Leverkusen",
  Leipzig = "RB Leipzig",
  Stuttgart = "VfB Stuttgart",
  Frankfurt = "Eintracht Frankfurt",
  Wolfsburg = "VfL Wolfsburg",
  Freiburg = "SC Freiburg",
  Mainz = "1. FSV Mainz 05",
  Hoffenheim = "TSG Hoffenheim",
  Gladbach = "Borussia Mönchengladbach",
  Union = "1. FC Union Berlin",
  Bremen = "Werder Bremen",
  Augsburg = "FC Augsburg",
  Heidenheim = "1. FC Heidenheim",
  Bochum = "VfL Bochum",
  Pauli = "FC St. Pauli",
  Kiel = "Holstein Kiel",

  // Bundesliga 2
  Koeln = "1. FC Köln",
  Darmstadt = "SV Darmstadt 98",
  Duesseldorf = "Fortuna Düsseldorf",
  HSV = "Hamburger SV",
  KSC = "Karlsruher SC",
  Hannover = "Hannover 96",
  Paderborn = "SC Paderborn 07",
  Fuerth = "Greuther Fürth",
  Hertha = "Hertha BSC",
  Schalke = "FC Schalke 04",
  Elversberg = "SV 07 Elversberg",
  Nuernberg = "1. FC Nürnberg",
  Magdeburg = "1. FC Magdeburg",
  Braunschweig = "Eintracht Braunschweig",
  Ulm = "SSV Ulm 1846",
  Muenster = "Preußen Münster",
  Regensburg = "SSV Jahn Regensburg",
  Kaiserslautern = "1. FC Kaiserslautern",

  // Premier League (England 1)
  ManCity = "Manchester City",
  Arsenal = "Arsenal FC",
  Liverpool = "Liverpool FC",
  AstonVilla = "Aston Villa",
  Tottenham = "Tottenham Hotspur",
  Chelsea = "Chelsea FC",
  ManUtd = "Manchester United",
  Newcastle = "Newcastle United",
  WestHam = "West Ham United",
  CrystalPalace = "Crystal Palace",
  Brighton = "Brighton & Hove Albion",
  Bournemouth = "AFC Bournemouth",
  Fulham = "Fulham FC",
  Wolves = "Wolverhampton Wanderers",
  Everton = "Everton FC",
  Brentford = "Brentford FC",
  Nottingham = "Nottingham Forest",
  Leicester = "Leicester City",
  Ipswich = "Ipswich Town",
  Southampton = "Southampton FC",

  // Championship (England 2 - Selection)
  Leeds = "Leeds United",
  Burnley = "Burnley FC",
  Luton = "Luton Town",
  SheffieldUtd = "Sheffield United",
  WestBrom = "West Bromwich Albion",
  Norwich = "Norwich City",
  Coventry = "Coventry City",
  Middlesbrough = "Middlesbrough FC",
  Sunderland = "Sunderland AFC",
  Watford = "Watford FC",
  Stoke = "Stoke City",
  QPR = "Queens Park Rangers",

  // La Liga (Spain - Extended)
  RealMadrid = "Real Madrid",
  Barcelona = "FC Barcelona",
  Atletico = "Atlético Madrid",
  Girona = "Girona FC",
  Sociedad = "Real Sociedad",
  Bilbao = "Athletic Bilbao",
  Valencia = "Valencia CF",
  Sevilla = "Sevilla FC",
  Villarreal = "Villarreal CF",
  Betis = "Real Betis",

  // Serie A (Italy - Extended)
  Inter = "Inter Milan",
  Milan = "AC Milan",
  Juventus = "Juventus FC",
  Atalanta = "Atalanta BC",
  Roma = "AS Roma",
  Napoli = "SSC Napoli",
  Lazio = "S.S. Lazio",
  Fiorentina = "ACF Fiorentina",
  Bologna = "Bologna FC",
  Torino = "Torino FC",

  // Ligue 1 (France - Extended)
  PSG = "Paris Saint-Germain",
  Monaco = "AS Monaco",
  Lyon = "Olympique Lyonnais",
  Marseille = "Olympique Marseille",
  Lille = "LOSC Lille",
  Lens = "RC Lens",
  Rennes = "Stade Rennais",
  Nice = "OGC Nice"
}

export type League = 
  | 'bundesliga1' 
  | 'bundesliga2' 
  | 'premierLeague' 
  | 'championship' 
  | 'laLiga' 
  | 'serieA' 
  | 'ligue1'
  | 'championsLeague' 
  | 'dfbPokal';

export type Language = 'de' | 'en';

export interface Fixture {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string; // ISO Date
  time: string; // HH:mm
  league: League;
}

export interface LeagueTableEntry {
  rank: number;
  team: string; // Team name string to match enum
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  points: number;
  form: string[]; // ["W", "L", "D", "W", "W"]
}

export interface Referee {
    name: string;
    avgCards: number;
    strictness: 'Low' | 'Medium' | 'High';
    description: string;
}

export interface MatchContext {
  league: League;
  weather: string;
  homeInjuries: string[];
  awayInjuries: string[];
  isWinterBreakReturn: boolean;
  travelDistanceKm: number;
  tacticalNotes: string;
  scenario?: string; // What-If scenario
  standings?: {
    home: LeagueTableEntry;
    away: LeagueTableEntry;
  };
  referee?: string;
}

export interface LiveContextData {
  homeInjuries: string[];
  awayInjuries: string[];
  weather: string;
  tacticalNotes: string;
}

export interface ShapFactor {
  name: string;
  impact: number; // Percentage impact (positive or negative)
  description: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface TacticalMetrics {
  attack: number; // 0-100
  defense: number;
  possession: number;
  intensity: number; // Pressing/Running
}

export interface TimelineEvent {
  minute: number;
  type: 'goal' | 'card_yellow' | 'card_red' | 'sub' | 'var';
  description: string;
  team: 'home' | 'away';
}

export interface KeyBattle {
  homePlayer: string;
  awayPlayer: string;
  description: string;
  winner: 'home' | 'away' | 'draw';
}

export interface Player {
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  number: number;
}

export interface PlayerStats {
    name: string;
    position: string;
    goals: number;
    assists: number;
    rating: number; // 1-10
    condition: number; // 0-100%
    form: string[]; // Last 5
    value: string; // Market value
}

export interface SquadLineup {
  formation: string; // e.g. "4-2-3-1"
  startingXI: Player[];
}

export interface MomentumPoint {
  minute: number;
  value: number; // Positive = Home dominance, Negative = Away dominance
}

export interface PredictionResult {
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  predictedScore: string;
  confidenceScore: number;
  shapFactors: ShapFactor[];
  analysisText: string;
  socialPost: string;
  tactical: {
    home: TacticalMetrics;
    away: TacticalMetrics;
  };
  timeline: TimelineEvent[];
  keyBattle: KeyBattle;
  lineups?: {
    home: SquadLineup;
    away: SquadLineup;
  };
  momentum?: MomentumPoint[];
}

export interface MatchForm {
  matchday: number;
  opponent: string;
  result: string; // "W", "D", "L"
  xG: number;
  xGA: number; // xG Against
  scored: number;
  conceded: number;
}

export interface H2HMatch {
  date: string;
  homeScore: number;
  awayScore: number;
  winner: 'home' | 'away' | 'draw';
}

export interface TeamData {
  injuries: Array<{player: string, type: string, probability: number}>;
  recentForm: MatchForm[];
  leaguePosition: number;
  squadStrength: number; // 0-100
  h2h: H2HMatch[]; // Last direct encounters
}

export interface BacktestResult extends PredictionResult {
  actualScore: string;
  actualResult: 'home' | 'draw' | 'away';
  brierScore: number; // Accuracy metric
  matchDate: string;
}

export interface Odds {
  provider: string;
  home: number;
  draw: number;
  away: number;
}

export interface HeatmapPoint {
  x: number; // 0-100%
  y: number; // 0-100%
  value: number; // Intensity 0-1
  team: 'home' | 'away';
}

// --- NEW TYPES FOR BETTING SYSTEM ---

export type BetStatus = 'open' | 'won' | 'lost';

export interface Bet {
    id: string;
    fixture: string;
    selection: 'home' | 'draw' | 'away';
    selectionName: string;
    odds: number;
    stake: number;
    potentialReturn: number;
    status: BetStatus;
    timestamp: number;
    league: League;
}

// --- NEW TYPES FOR BULK PREDICTION & TICKER ---

export interface BatchMatchPrediction {
  fixtureId: string;
  homeTeam: Team;
  awayTeam: Team;
  predictedHomeScore: number;
  predictedAwayScore: number;
  confidence: number;
  reasoning: string; // Short explanation
  winner: 'home' | 'away' | 'draw';
}

export interface MatchEvent {
  minute: number;
  type: 'goal';
  team: 'home' | 'away';
  scoreUpdate: string; // e.g. "1:0"
}

export interface SimulatedMatchResult {
    fixtureId: string;
    homeScore: number;
    awayScore: number;
    winner: 'home' | 'away' | 'draw';
    events: MatchEvent[]; // Timestamps for the ticker
}

export interface PredictionHistoryEntry {
  id: string;
  date: string;
  league: League;
  predictions: BatchMatchPrediction[];
  validated: boolean;
  actualResults?: SimulatedMatchResult[];
  accuracyStats?: {
    correctTendency: number; // Percentage
    correctScore: number; // Percentage
    avgBrierScore: number;
  };
}

// --- NEW TYPES FOR TRANSFER SCOUT ---

export interface TransferAnalysis {
    playerName: string;
    targetTeam: Team;
    fitScore: number; // 0-100
    pros: string[];
    cons: string[];
    verdict: string;
    tacticalFit: string;
    marketValueEstimate: string;
}

// --- NEW TYPES FOR HISTORICAL ARCHIVE ---

export interface HistoricalMatchResult {
    id: string;
    homeTeam: Team;
    awayTeam: Team;
    homeScore: number;
    awayScore: number;
    date: string;
    season: string; // "2023/24", "2022/23"
    matchday: number;
}

// --- APP SETTINGS ---

export interface AppSettings {
    audioEnabled: boolean;
    animationsEnabled: boolean;
    defaultStake: number;
    themeMode: 'dark' | 'light'; // Light not fully implemented but structure ready
}

// --- GAMIFICATION & SOCIAL ---

export interface ManagerProfile {
    level: number;
    xp: number;
    xpNextLevel: number;
    badges: string[];
}

export interface CommunityPoll {
    home: number; // %
    draw: number; // %
    away: number; // %
    totalVotes: number;
}

export type ViewMode = 'essential' | 'expert';
