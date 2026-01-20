
import { Team, TeamData, Odds, HeatmapPoint, H2HMatch, LeagueTableEntry, League, Fixture, BatchMatchPrediction, HistoricalMatchResult, PlayerStats, SimulatedMatchResult, MatchEvent, CommunityPoll } from "../types";
import { 
  BUNDESLIGA_1_TEAMS, BUNDESLIGA_2_TEAMS, 
  PREMIER_LEAGUE_TEAMS, CHAMPIONSHIP_TEAMS,
  LA_LIGA_TEAMS, SERIE_A_TEAMS, LIGUE_1_TEAMS,
  CHAMPIONS_LEAGUE_TEAMS, DFB_POKAL_TEAMS
} from "../constants";

// Simulated Data Repository
const MOCK_INJURIES: Record<string, Array<{player: string, type: string, probability: number}>> = {
  [Team.Bayern]: [
    { player: "Leroy Sané", type: "Groin Injury", probability: 0.2 },
    { player: "Sacha Boey", type: "Meniscus", probability: 0.0 }
  ],
  [Team.Dortmund]: [
    { player: "Julian Brandt", type: "Illness", probability: 0.5 },
    { player: "Karim Adeyemi", type: "Muscle", probability: 0.0 }
  ],
  [Team.ManCity]: [
     { player: "Kevin De Bruyne", type: "Hamstring", probability: 0.3 }
  ],
  [Team.Liverpool]: [
     { player: "Alisson", type: "Hamstring", probability: 0.0 }
  ],
  [Team.RealMadrid]: [
     { player: "Courtois", type: "ACL", probability: 0.0 }
  ]
};

const generateMockForm = () => {
  return Array.from({ length: 5 }, (_, i) => ({
    matchday: 28 - i,
    opponent: "Opponent",
    result: Math.random() > 0.5 ? "W" : Math.random() > 0.5 ? "D" : "L",
    xG: +(Math.random() * 2.5 + 0.5).toFixed(2),
    xGA: +(Math.random() * 2.0 + 0.2).toFixed(2),
    scored: Math.floor(Math.random() * 4),
    conceded: Math.floor(Math.random() * 3)
  })).reverse();
};

const generateMockH2H = (): H2HMatch[] => {
    return Array.from({length: 5}, (_, i) => {
        const h = Math.floor(Math.random() * 3);
        const a = Math.floor(Math.random() * 3);
        return {
            date: `${2023 - i}-04-01`,
            homeScore: h,
            awayScore: a,
            winner: h > a ? 'home' : a > h ? 'away' : 'draw'
        }
    });
}

export const fetchTeamData = async (team: Team): Promise<TeamData> => {
  await new Promise(resolve => setTimeout(resolve, 600));

  return {
    injuries: MOCK_INJURIES[team] || [],
    recentForm: generateMockForm(),
    leaguePosition: Math.floor(Math.random() * 18) + 1,
    squadStrength: Math.floor(85 + Math.random() * 15),
    h2h: generateMockH2H() 
  };
};

export const fetchHistoricalMatch = async (home: Team, away: Team, date: string) => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const scoreHome = (home.length % 3);
  const scoreAway = (away.length % 3);
  
  const actualResult: 'home' | 'away' | 'draw' = scoreHome > scoreAway ? 'home' : scoreHome < scoreAway ? 'away' : 'draw';

  return {
    actualScore: `${scoreHome}:${scoreAway}`,
    actualResult
  };
};

export const fetchOdds = async (home: Team, away: Team): Promise<Odds> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const base = 2.0;
  const homeOdd = +(base + Math.random() * 1.5).toFixed(2);
  const awayOdd = +(base + Math.random() * 1.5).toFixed(2);
  const drawOdd = +(3.0 + Math.random()).toFixed(2);

  return {
    provider: "Bet365 (Simulated)",
    home: homeOdd,
    draw: drawOdd,
    away: awayOdd
  };
};

export const fetchHeatmapData = async (team: Team): Promise<HeatmapPoint[]> => {
    return Array.from({length: 15}, () => ({
        x: 50 + Math.random() * 50,
        y: Math.random() * 100,
        value: Math.random(),
        team: 'home'
    }));
};

const getTeamsForLeague = (league: League): string[] => {
     switch(league) {
        case 'bundesliga1': return BUNDESLIGA_1_TEAMS;
        case 'bundesliga2': return BUNDESLIGA_2_TEAMS;
        case 'premierLeague': return PREMIER_LEAGUE_TEAMS;
        case 'championship': return CHAMPIONSHIP_TEAMS;
        case 'laLiga': return LA_LIGA_TEAMS;
        case 'serieA': return SERIE_A_TEAMS;
        case 'ligue1': return LIGUE_1_TEAMS;
        case 'championsLeague': return CHAMPIONS_LEAGUE_TEAMS;
        case 'dfbPokal': return DFB_POKAL_TEAMS;
        default: return BUNDESLIGA_1_TEAMS;
    }
}

export const fetchLeagueTable = async (league: League): Promise<LeagueTableEntry[]> => {
    
    // For Cups, we simulate a "Group Stage" table or empty list for K.O.
    if (league === 'dfbPokal') return []; 

    const teams = getTeamsForLeague(league);

    const table: LeagueTableEntry[] = teams.map(team => {
        const played = 28;
        const won = Math.floor(Math.random() * 20);
        const drawn = Math.floor(Math.random() * 8);
        const lost = played - won - drawn;
        return {
            rank: 0,
            team: team,
            played,
            won,
            drawn,
            lost,
            gf: won * 2 + drawn,
            ga: lost * 2 + drawn,
            points: won * 3 + drawn,
            form: Array.from({length:5}, () => Math.random() > 0.5 ? "W" : Math.random() > 0.5 ? "D" : "L")
        };
    });

    table.sort((a,b) => b.points - a.points);
    return table.map((entry, index) => ({...entry, rank: index + 1}));
};

export const fetchCurrentMatchday = async (league: League): Promise<Fixture[]> => {
    const teams = [...getTeamsForLeague(league)];
    
    // Shuffle teams
    for (let i = teams.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [teams[i], teams[j]] = [teams[j], teams[i]];
    }

    const fixtures: Fixture[] = [];
    const isCup = league === 'championsLeague' || league === 'dfbPokal';
    
    // Create random matches
    const maxMatches = isCup ? 4 : 9; // Show fewer matches for cup demo

    for (let i = 0; i < teams.length; i += 2) {
        if (fixtures.length >= maxMatches) break;
        if (i + 1 >= teams.length) break;
        
        const home = teams[i];
        const away = teams[i+1];
        
        let time = "15:30";
        if (league === 'premierLeague') time = "16:00";
        if (league === 'laLiga' || league === 'serieA') time = "21:00";
        if (isCup) time = "21:00";

        const d = new Date();
        d.setDate(d.getDate() + (5 + 7 - d.getDay()) % 7); 
        if (isCup) d.setDate(d.getDate() + 2); // Midweek

        fixtures.push({
            id: `match-${league}-${i}`,
            homeTeam: home as Team,
            awayTeam: away as Team,
            date: d.toISOString().split('T')[0],
            time: time,
            league: league
        });
    }
    
    return fixtures.sort((a, b) => a.time.localeCompare(b.time));
};

export const simulateWeekendResults = (predictions: BatchMatchPrediction[]): SimulatedMatchResult[] => {
    return predictions.map(p => {
        const rand = Math.random();
        let homeScore = p.predictedHomeScore;
        let awayScore = p.predictedAwayScore;

        if (rand < 0.3) {
            homeScore = Math.floor(Math.random() * 4);
            awayScore = Math.floor(Math.random() * 4);
        }

        // Generate timestamps for goals for the ticker
        const events: MatchEvent[] = [];
        let currentHome = 0;
        let currentAway = 0;

        for (let i=0; i<homeScore; i++) {
            currentHome++;
            events.push({
                minute: Math.floor(Math.random() * 90) + 1,
                type: 'goal',
                team: 'home',
                scoreUpdate: `${currentHome}:${currentAway}` // This is a bit simplified, score updates logic is complex for async goals
            });
        }
        for (let i=0; i<awayScore; i++) {
            currentAway++;
            events.push({
                minute: Math.floor(Math.random() * 90) + 1,
                type: 'goal',
                team: 'away',
                scoreUpdate: `${currentHome}:${currentAway}`
            });
        }
        
        // Sort events by minute
        events.sort((a,b) => a.minute - b.minute);

        return {
            fixtureId: p.fixtureId,
            homeScore,
            awayScore,
            winner: homeScore > awayScore ? 'home' : awayScore > homeScore ? 'away' : 'draw' as 'home' | 'away' | 'draw',
            events
        };
    });
};

export const fetchHistoricalSeasonResults = async (league: League, season: string): Promise<HistoricalMatchResult[]> => {
    await new Promise(resolve => setTimeout(resolve, 700));

    const teams = getTeamsForLeague(league);
    const results: HistoricalMatchResult[] = [];
    const matchdays = 10; // Reduce amount for demo

    for (let md = 1; md <= matchdays; md++) {
        for (let i = 0; i < 5; i++) {
            const hIdx = Math.floor(Math.random() * teams.length);
            let aIdx = Math.floor(Math.random() * teams.length);
            while (aIdx === hIdx) aIdx = Math.floor(Math.random() * teams.length);

            results.push({
                id: `${season}-md${md}-${i}`,
                homeTeam: teams[hIdx] as Team,
                awayTeam: teams[aIdx] as Team,
                homeScore: Math.floor(Math.random() * 5),
                awayScore: Math.floor(Math.random() * 5),
                date: `Matchday ${md}`,
                season: season,
                matchday: md
            });
        }
    }
    
    return results.reverse();
};

export const fetchPlayerStats = async (name: string, position: string): Promise<PlayerStats> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Simulate realistic stats based on position
    const isGk = position === 'GK';
    const isDef = position === 'DEF';
    const isFwd = position === 'FWD';

    return {
        name,
        position,
        goals: isGk ? 0 : isDef ? Math.floor(Math.random() * 3) : Math.floor(Math.random() * 20),
        assists: isGk ? 0 : Math.floor(Math.random() * 10),
        rating: +(6.5 + Math.random() * 2.5).toFixed(1),
        condition: Math.floor(90 + Math.random() * 10),
        form: Array.from({length: 5}, () => Math.random() > 0.4 ? "W" : "D"),
        value: `${Math.floor(10 + Math.random() * 90)} Mio €`
    };
};

export const fetchCommunityPoll = async (home: Team, away: Team): Promise<CommunityPoll> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Simulate biased voting based on "popularity"
    const homePop = home === Team.Bayern ? 0.7 : 0.4;
    const awayPop = away === Team.Bayern ? 0.7 : 0.4;
    
    let h = Math.random() * 0.5 + (homePop * 0.3);
    let a = Math.random() * 0.5 + (awayPop * 0.3);
    let d = 1 - h - a;
    
    // Normalize to 100
    if (d < 0) d = 0.1;
    const total = h + a + d;
    
    return {
        home: Math.round((h / total) * 100),
        draw: Math.round((d / total) * 100),
        away: Math.round((a / total) * 100),
        totalVotes: Math.floor(Math.random() * 5000) + 1000
    };
}
