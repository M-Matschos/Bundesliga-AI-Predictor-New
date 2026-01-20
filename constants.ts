
import { Team, MatchContext, Referee } from './types';

export const BUNDESLIGA_1_TEAMS = [
  Team.Bayern, Team.Dortmund, Team.Leverkusen, Team.Leipzig, Team.Stuttgart,
  Team.Frankfurt, Team.Wolfsburg, Team.Freiburg, Team.Mainz, Team.Hoffenheim,
  Team.Gladbach, Team.Union, Team.Bremen, Team.Augsburg, Team.Heidenheim,
  Team.Bochum, Team.Pauli, Team.Kiel
];

export const BUNDESLIGA_2_TEAMS = [
  Team.Koeln, Team.Darmstadt, Team.Duesseldorf, Team.HSV, Team.KSC,
  Team.Hannover, Team.Paderborn, Team.Fuerth, Team.Hertha, Team.Schalke,
  Team.Elversberg, Team.Nuernberg, Team.Magdeburg, Team.Braunschweig,
  Team.Ulm, Team.Muenster, Team.Regensburg, Team.Kaiserslautern
];

export const PREMIER_LEAGUE_TEAMS = [
  Team.ManCity, Team.Arsenal, Team.Liverpool, Team.AstonVilla, Team.Tottenham,
  Team.Chelsea, Team.ManUtd, Team.Newcastle, Team.WestHam, Team.CrystalPalace,
  Team.Brighton, Team.Bournemouth, Team.Fulham, Team.Wolves, Team.Everton,
  Team.Brentford, Team.Nottingham, Team.Leicester, Team.Ipswich, Team.Southampton
];

export const CHAMPIONSHIP_TEAMS = [
  Team.Leeds, Team.Burnley, Team.Luton, Team.SheffieldUtd, Team.WestBrom,
  Team.Norwich, Team.Coventry, Team.Middlesbrough, Team.Sunderland, Team.Watford,
  Team.Stoke, Team.QPR
];

export const LA_LIGA_TEAMS = [
  Team.RealMadrid, Team.Barcelona, Team.Atletico, Team.Girona, Team.Sociedad, Team.Bilbao,
  Team.Valencia, Team.Sevilla, Team.Villarreal, Team.Betis
];

export const SERIE_A_TEAMS = [
  Team.Inter, Team.Milan, Team.Juventus, Team.Atalanta, Team.Roma, Team.Napoli,
  Team.Lazio, Team.Fiorentina, Team.Bologna, Team.Torino
];

export const LIGUE_1_TEAMS = [
  Team.PSG, Team.Monaco, Team.Lyon, Team.Marseille,
  Team.Lille, Team.Lens, Team.Rennes, Team.Nice
];

// Combine teams for Cups
export const CHAMPIONS_LEAGUE_TEAMS = [
  ...BUNDESLIGA_1_TEAMS.slice(0, 5),
  ...PREMIER_LEAGUE_TEAMS.slice(0, 4),
  ...LA_LIGA_TEAMS.slice(0, 4),
  ...SERIE_A_TEAMS.slice(0, 4),
  ...LIGUE_1_TEAMS.slice(0, 3)
];

export const DFB_POKAL_TEAMS = [
  ...BUNDESLIGA_1_TEAMS,
  ...BUNDESLIGA_2_TEAMS
];

export const TEAM_LOGOS: Record<Team, string> = {
  // DE - BL1
  [Team.Bayern]: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_München_logo_%282017%29.svg",
  [Team.Dortmund]: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg",
  [Team.Leverkusen]: "https://upload.wikimedia.org/wikipedia/de/f/f7/Bayer_04_Leverkusen_Logo.svg",
  [Team.Leipzig]: "https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg",
  [Team.Stuttgart]: "https://upload.wikimedia.org/wikipedia/commons/e/eb/VfB_Stuttgart_1893_Logo.svg",
  [Team.Frankfurt]: "https://upload.wikimedia.org/wikipedia/commons/0/04/Eintracht_Frankfurt_Logo.svg",
  [Team.Wolfsburg]: "https://upload.wikimedia.org/wikipedia/commons/c/ce/VfL_Wolfsburg_Logo.svg",
  [Team.Freiburg]: "https://upload.wikimedia.org/wikipedia/de/f/f1/SC-Freiburg_Logo-neu.svg",
  [Team.Mainz]: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Logo_Mainz_05.svg",
  [Team.Hoffenheim]: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Logo_TSG_Hoffenheim.svg",
  [Team.Gladbach]: "https://upload.wikimedia.org/wikipedia/commons/8/81/Borussia_Mönchengladbach_logo.svg",
  [Team.Union]: "https://upload.wikimedia.org/wikipedia/commons/4/44/1._FC_Union_Berlin_Logo.svg",
  [Team.Bremen]: "https://upload.wikimedia.org/wikipedia/commons/b/be/SV-Werder-Bremen-Logo.svg",
  [Team.Augsburg]: "https://upload.wikimedia.org/wikipedia/de/b/b5/Logo_FC_Augsburg.svg",
  [Team.Heidenheim]: "https://upload.wikimedia.org/wikipedia/commons/9/9d/1._FC_Heidenheim_1846.svg",
  [Team.Bochum]: "https://upload.wikimedia.org/wikipedia/commons/7/72/VfL_Bochum_logo.svg",
  [Team.Pauli]: "https://upload.wikimedia.org/wikipedia/de/0/04/FC_St._Pauli_2024_Logo.svg",
  [Team.Kiel]: "https://upload.wikimedia.org/wikipedia/commons/3/35/Holstein_Kiel_Logo.svg",
  
  // DE - BL2
  [Team.Koeln]: "https://upload.wikimedia.org/wikipedia/commons/0/0a/1.FC_Köln_Logo.svg",
  [Team.Darmstadt]: "https://upload.wikimedia.org/wikipedia/commons/8/87/SV_Darmstadt_98_Logo.svg",
  [Team.Duesseldorf]: "https://upload.wikimedia.org/wikipedia/commons/9/94/Fortuna_Düsseldorf.svg",
  [Team.HSV]: "https://upload.wikimedia.org/wikipedia/commons/6/66/HSV-Logo.svg",
  [Team.KSC]: "https://upload.wikimedia.org/wikipedia/commons/3/30/Karlsruher_SC_Logo.svg",
  [Team.Hannover]: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Hannover_96_Logo.svg",
  [Team.Paderborn]: "https://upload.wikimedia.org/wikipedia/commons/e/e3/SC_Paderborn_07_Logo.svg",
  [Team.Fuerth]: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Greuther_Fürth_Logo.svg",
  [Team.Hertha]: "https://upload.wikimedia.org/wikipedia/commons/8/81/Hertha_BSC_Logo_2012.svg",
  [Team.Schalke]: "https://upload.wikimedia.org/wikipedia/commons/6/6d/FC_Schalke_04_Logo.svg",
  [Team.Elversberg]: "https://upload.wikimedia.org/wikipedia/commons/a/a2/SV_07_Elversberg_Logo.svg",
  [Team.Nuernberg]: "https://upload.wikimedia.org/wikipedia/commons/f/fa/1._FC_Nürnberg_logo.svg",
  [Team.Magdeburg]: "https://upload.wikimedia.org/wikipedia/commons/a/a0/1._FC_Magdeburg.svg",
  [Team.Braunschweig]: "https://upload.wikimedia.org/wikipedia/commons/4/45/Eintracht_Braunschweig_Logo.svg",
  [Team.Ulm]: "https://upload.wikimedia.org/wikipedia/commons/2/22/SSV_Ulm_1846_Logo.svg",
  [Team.Muenster]: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Preussen_Münster_Logo.svg",
  [Team.Regensburg]: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Logo_Jahn_Regensburg.svg",
  [Team.Kaiserslautern]: "https://upload.wikimedia.org/wikipedia/commons/d/d3/1._FC_Kaiserslautern.svg",

  // UK - Premier League
  [Team.ManCity]: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
  [Team.Arsenal]: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
  [Team.Liverpool]: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
  [Team.AstonVilla]: "https://upload.wikimedia.org/wikipedia/en/9/9f/Aston_Villa_logo.svg",
  [Team.Tottenham]: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",
  [Team.Chelsea]: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
  [Team.ManUtd]: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg",
  [Team.Newcastle]: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg",
  [Team.WestHam]: "https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg",
  [Team.CrystalPalace]: "https://upload.wikimedia.org/wikipedia/en/a/a2/Crystal_Palace_FC_logo_%282022%29.svg",
  [Team.Brighton]: "https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg",
  [Team.Bournemouth]: "https://upload.wikimedia.org/wikipedia/en/e/e5/AFC_Bournemouth_%282013%29.svg",
  [Team.Fulham]: "https://upload.wikimedia.org/wikipedia/en/e/eb/Fulham_FC_%28shield%29.svg",
  [Team.Wolves]: "https://upload.wikimedia.org/wikipedia/en/f/fc/Wolverhampton_Wanderers.svg",
  [Team.Everton]: "https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg",
  [Team.Brentford]: "https://upload.wikimedia.org/wikipedia/en/2/2a/Brentford_FC_crest.svg",
  [Team.Nottingham]: "https://upload.wikimedia.org/wikipedia/en/dd/Nottingham_Forest_FC_logo.svg",
  [Team.Leicester]: "https://upload.wikimedia.org/wikipedia/en/2/2d/Leicester_City_crest.svg",
  [Team.Ipswich]: "https://upload.wikimedia.org/wikipedia/en/4/43/Ipswich_Town.svg",
  [Team.Southampton]: "https://upload.wikimedia.org/wikipedia/en/c/c9/FC_Southampton.svg",

  // UK - Championship
  [Team.Leeds]: "https://upload.wikimedia.org/wikipedia/en/5/54/Leeds_United_F.C._logo.svg",
  [Team.Burnley]: "https://upload.wikimedia.org/wikipedia/en/6/62/Burnley_F.C._Logo.svg",
  [Team.Luton]: "https://upload.wikimedia.org/wikipedia/en/9/9d/Luton_Town_logo.svg",
  [Team.SheffieldUtd]: "https://upload.wikimedia.org/wikipedia/en/9/9c/Sheffield_United_FC_logo.svg",
  [Team.WestBrom]: "https://upload.wikimedia.org/wikipedia/en/8/8b/West_Bromwich_Albion.svg",
  [Team.Norwich]: "https://upload.wikimedia.org/wikipedia/en/8/8c/Norwich_City.svg",
  [Team.Coventry]: "https://upload.wikimedia.org/wikipedia/en/9/94/Coventry_City_FC_logo.svg",
  [Team.Middlesbrough]: "https://upload.wikimedia.org/wikipedia/en/2/2c/Middlesbrough_FC_crest.svg",
  [Team.Sunderland]: "https://upload.wikimedia.org/wikipedia/en/7/77/Sunderland_AFC_logo.svg",
  [Team.Watford]: "https://upload.wikimedia.org/wikipedia/en/e/e2/Watford.svg",
  [Team.Stoke]: "https://upload.wikimedia.org/wikipedia/en/2/29/Stoke_City_FC.svg",
  [Team.QPR]: "https://upload.wikimedia.org/wikipedia/en/3/31/Queens_Park_Rangers_crest.svg",

  // Spain
  [Team.RealMadrid]: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
  [Team.Barcelona]: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
  [Team.Atletico]: "https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg",
  [Team.Girona]: "https://upload.wikimedia.org/wikipedia/en/9/90/For_Girona_FC.svg",
  [Team.Sociedad]: "https://upload.wikimedia.org/wikipedia/en/f/f1/Real_Sociedad_logo.svg",
  [Team.Bilbao]: "https://upload.wikimedia.org/wikipedia/en/9/98/Club_Athletic_Bilbao_logo.svg",
  [Team.Valencia]: "https://upload.wikimedia.org/wikipedia/en/c/ce/Valenciacf.svg",
  [Team.Sevilla]: "https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg",
  [Team.Villarreal]: "https://upload.wikimedia.org/wikipedia/en/7/70/Villarreal_CF_logo.svg",
  [Team.Betis]: "https://upload.wikimedia.org/wikipedia/en/1/13/Real_betis_logo.svg",

  // Italy
  [Team.Inter]: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
  [Team.Milan]: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg",
  [Team.Juventus]: "https://upload.wikimedia.org/wikipedia/commons/5/51/Juventus_FC_2017_icon_%28black%29.svg",
  [Team.Atalanta]: "https://upload.wikimedia.org/wikipedia/en/6/66/AtalantaBC.svg",
  [Team.Roma]: "https://upload.wikimedia.org/wikipedia/en/f/f7/AS_Roma_logo_%282017%29.svg",
  [Team.Napoli]: "https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Neapel.svg",
  [Team.Lazio]: "https://upload.wikimedia.org/wikipedia/en/c/ce/S.S._Lazio_badge.svg",
  [Team.Fiorentina]: "https://upload.wikimedia.org/wikipedia/commons/7/79/ACF_Fiorentina_2.svg",
  [Team.Bologna]: "https://upload.wikimedia.org/wikipedia/en/5/5b/Bologna_F.C._1909_logo.svg",
  [Team.Torino]: "https://upload.wikimedia.org/wikipedia/en/2/2e/Torino_FC_Logo.svg",

  // France
  [Team.PSG]: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg",
  [Team.Monaco]: "https://upload.wikimedia.org/wikipedia/en/b/ba/AS_Monaco_FC.svg",
  [Team.Lyon]: "https://upload.wikimedia.org/wikipedia/en/c/c6/Olympique_Lyonnais.svg",
  [Team.Marseille]: "https://upload.wikimedia.org/wikipedia/en/8/86/Olympique_Marseille_logo.svg",
  [Team.Lille]: "https://upload.wikimedia.org/wikipedia/en/6/6f/LOSC_Lille_Logo.svg",
  [Team.Lens]: "https://upload.wikimedia.org/wikipedia/en/c/cc/RC_Lens_logo.svg",
  [Team.Rennes]: "https://upload.wikimedia.org/wikipedia/en/9/9e/Stade_Rennais_FC.svg",
  [Team.Nice]: "https://upload.wikimedia.org/wikipedia/en/2/2e/OGC_Nice_logo.svg",
};

export const INITIAL_CONTEXT: MatchContext = {
  league: 'bundesliga1',
  weather: "", 
  homeInjuries: [],
  awayInjuries: [],
  isWinterBreakReturn: false,
  travelDistanceKm: 0,
  tacticalNotes: "",
  scenario: "",
  referee: "Deniz Aytekin"
};

export const REFEREES: Referee[] = [
    { name: "Deniz Aytekin", avgCards: 3.8, strictness: "Medium", description: "Erfahren, kommunikativ, lässt Spiel laufen." },
    { name: "Felix Brych", avgCards: 3.2, strictness: "Low", description: "Sehr souverän, pfeift wenig Kleinigkeiten." },
    { name: "Daniel Siebert", avgCards: 4.5, strictness: "High", description: "Streng, greift schnell durch." },
    { name: "Szymon Marciniak", avgCards: 4.1, strictness: "Medium", description: "Top-Niveau, physisches Spiel erlaubt." },
    { name: "Michael Oliver", avgCards: 3.5, strictness: "Medium", description: "Premier League Stil, lässt Vorteil laufen." },
    { name: "Anthony Taylor", avgCards: 4.8, strictness: "High", description: "Viele Karten, strikte Regelauslegung." }
];

export const TEAM_COLORS: Record<string, string> = {
    // Default Fallback
    "default": "#10b981", 
    // BL1
    [Team.Bayern]: "#DC052D",
    [Team.Dortmund]: "#FDE100",
    [Team.Leverkusen]: "#E32221",
    [Team.Leipzig]: "#DD0741",
    [Team.Stuttgart]: "#E32219",
    [Team.Frankfurt]: "#E1000F",
    [Team.Wolfsburg]: "#65B32E",
    [Team.Freiburg]: "#000000",
    [Team.Mainz]: "#C3141F",
    [Team.Hoffenheim]: "#1C63B7",
    [Team.Gladbach]: "#000000",
    [Team.Union]: "#D4011D",
    [Team.Bremen]: "#1D9053",
    [Team.Augsburg]: "#BA3733",
    [Team.Heidenheim]: "#E2001A",
    [Team.Bochum]: "#005CA9",
    [Team.Pauli]: "#582F0E",
    [Team.Kiel]: "#27387F",
    
    // Int
    [Team.ManCity]: "#6CABDD",
    [Team.Arsenal]: "#EF0107",
    [Team.Liverpool]: "#C8102E",
    [Team.RealMadrid]: "#FEBE10",
    [Team.Barcelona]: "#A50044",
    [Team.PSG]: "#004171"
};
