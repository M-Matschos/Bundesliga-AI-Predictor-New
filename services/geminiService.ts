
import { GoogleGenAI, Type } from "@google/genai";
import { Team, MatchContext, PredictionResult, Language, LiveContextData, BatchMatchPrediction, Fixture, TransferAnalysis } from "../types";

export const fetchLiveContextWithGrounding = async (
  homeTeam: Team,
  awayTeam: Team,
  language: Language
): Promise<LiveContextData> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Find the CURRENT and LATEST injury list, suspensions, and unavailable players for the football teams: ${homeTeam} and ${awayTeam}.
    Also find the current weather forecast for the stadium of ${homeTeam} for the next matchday.
    Also look for any major tactical news or coach statements (e.g. "Coach X implies high pressing").

    Extract this information into a JSON object.
    
    For injuries, list the player name and the reason (e.g. "Harry Kane (Back Injury)").
    For weather, provide a short string (e.g. "Rain, 12°C").
    For tactical notes, summarize briefly.

    Output in ${language === 'de' ? 'German' : 'English'}.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }], // Enable Google Search Grounding
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          homeInjuries: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of injured/suspended players for home team"
          },
          awayInjuries: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of injured/suspended players for away team"
          },
          weather: { type: Type.STRING, description: "Current weather forecast" },
          tacticalNotes: { type: Type.STRING, description: "Brief tactical news" }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as LiveContextData;
  }

  throw new Error("Failed to fetch live context");
};

export const generatePrediction = async (
  homeTeam: Team,
  awayTeam: Team,
  context: MatchContext,
  language: Language
): Promise<PredictionResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const langInstruction = language === 'de' 
    ? "IMPORTANT: Output all text fields (description, analysisText, name, socialPost, timeline description, key battle description) in GERMAN language." 
    : "Output in English language.";

  const scenarioInstruction = context.scenario 
    ? `CRITICAL: The user has defined a specific SCENARIO: "${context.scenario}". You MUST adjust your prediction heavily based on this hypothetical event.` 
    : "";

  const standingsInfo = context.standings 
    ? `
      League Standings Context:
      - ${homeTeam} Rank: #${context.standings.home.rank} (${context.standings.home.points} pts).
      - ${awayTeam} Rank: #${context.standings.away.rank} (${context.standings.away.points} pts).
      Determine "Match Importance" based on this (e.g., Relegation battle, Title race).
      `
    : "Standings not available (Cup Match or Start of Season).";

  // Context Logic for Leagues
  let leagueContext = "";
  switch(context.league) {
      case 'bundesliga2': leagueContext = "League: 2. Bundesliga. Hard physical play, tight results."; break;
      case 'premierLeague': leagueContext = "League: Premier League. Very high intensity, fast pace, world-class individual quality."; break;
      case 'championship': leagueContext = "League: EFL Championship. Extremely physical, many games, unpredictable."; break;
      case 'championsLeague': leagueContext = "Tournament: UEFA Champions League. Highest level. Tactical nuances crucial. Home advantage in 2nd leg matters."; break;
      case 'dfbPokal': leagueContext = "Tournament: DFB-Pokal (Cup). Knockout rules. Lower league teams often fight hard at home."; break;
      default: leagueContext = "League: 1. Bundesliga.";
  }

  const refereeInstruction = context.referee 
    ? `Referee: ${context.referee}. Consider their strictness/avg cards in your card prediction and simulation.`
    : "";

  const prompt = `
    Act as an advanced Sports Analytics AI.
    
    ${leagueContext}
    Match: ${homeTeam} (Home) vs ${awayTeam} (Away).
    
    ${standingsInfo}

    Context Variables:
    - Weather: ${context.weather} (If Snow/Rain, increase variance/draw probability).
    - Home Injuries: ${context.homeInjuries.join(", ") || "None"} (Apply Squad Value Impact).
    - Away Injuries: ${context.awayInjuries.join(", ") || "None"} (Apply Squad Value Impact).
    - Travel Distance: ${context.travelDistanceKm}km (Apply fatigue factor if >500km).
    - Tactical Notes: ${context.tacticalNotes}.
    - ${refereeInstruction}

    ${scenarioInstruction}

    Task:
    1. Estimate win probabilities based on team strength, form, and the context variables above.
    2. Generate "SHAP Values" (Explainable AI): Identify specific factors driving the prediction.
    3. Calculate Tactical Metrics (0-100) for both teams.
    4. Provide a concise analytical summary.
    5. Generate a short, viral Social Media Post.
    6. Generate a simulated MATCH TIMELINE.
    7. Identify a KEY BATTLE.
    8. PREDICT STARTING LINEUPS based on injuries/suspensions and standard formation.
    9. Generate MOMENTUM data (0-90 mins).

    ${langInstruction}

    Return JSON format only.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview", 
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          homeWinProb: { type: Type.NUMBER, description: "Probability 0-100" },
          drawProb: { type: Type.NUMBER, description: "Probability 0-100" },
          awayWinProb: { type: Type.NUMBER, description: "Probability 0-100" },
          predictedScore: { type: Type.STRING, description: "e.g., 2:1" },
          confidenceScore: { type: Type.NUMBER, description: "0-10" },
          analysisText: { type: Type.STRING, description: "Short summary analysis" },
          socialPost: { type: Type.STRING, description: "Short viral text" },
          shapFactors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                impact: { type: Type.NUMBER },
                description: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["positive", "negative", "neutral"] }
              }
            }
          },
          tactical: {
            type: Type.OBJECT,
            properties: {
              home: {
                 type: Type.OBJECT,
                 properties: {
                    attack: { type: Type.NUMBER },
                    defense: { type: Type.NUMBER },
                    possession: { type: Type.NUMBER },
                    intensity: { type: Type.NUMBER },
                 }
              },
              away: {
                 type: Type.OBJECT,
                 properties: {
                    attack: { type: Type.NUMBER },
                    defense: { type: Type.NUMBER },
                    possession: { type: Type.NUMBER },
                    intensity: { type: Type.NUMBER },
                 }
              }
            }
          },
          timeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                minute: { type: Type.NUMBER },
                type: { type: Type.STRING, enum: ['goal', 'card_yellow', 'card_red', 'sub', 'var'] },
                description: { type: Type.STRING },
                team: { type: Type.STRING, enum: ['home', 'away'] }
              }
            }
          },
          keyBattle: {
            type: Type.OBJECT,
            properties: {
              homePlayer: { type: Type.STRING },
              awayPlayer: { type: Type.STRING },
              description: { type: Type.STRING },
              winner: { type: Type.STRING, enum: ['home', 'away', 'draw'] }
            }
          },
          lineups: {
            type: Type.OBJECT,
            properties: {
                home: {
                    type: Type.OBJECT,
                    properties: {
                        formation: { type: Type.STRING, description: "e.g. 4-2-3-1"},
                        startingXI: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    position: { type: Type.STRING, enum: ['GK', 'DEF', 'MID', 'FWD']},
                                    number: { type: Type.NUMBER }
                                }
                            }
                        }
                    }
                },
                away: {
                    type: Type.OBJECT,
                    properties: {
                        formation: { type: Type.STRING, description: "e.g. 4-2-3-1"},
                        startingXI: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    position: { type: Type.STRING, enum: ['GK', 'DEF', 'MID', 'FWD']},
                                    number: { type: Type.NUMBER }
                                }
                            }
                        }
                    }
                }
            }
          },
          momentum: {
              type: Type.ARRAY,
              items: {
                  type: Type.OBJECT,
                  properties: {
                      minute: { type: Type.NUMBER },
                      value: { type: Type.NUMBER, description: "Positive = Home Dom, Negative = Away Dom (-1 to 1)" }
                  }
              }
          }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as PredictionResult;
  }
  
  throw new Error("Failed to generate prediction");
};

export const analyzeMatchdayBatch = async (
    fixtures: Fixture[],
    language: Language
): Promise<BatchMatchPrediction[]> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY is missing");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const matchList = fixtures.map(f => `ID: ${f.id} | ${f.homeTeam} vs ${f.awayTeam}`).join("\n");
    const league = fixtures[0].league;

    const prompt = `
        Analyze the following matches for League/Tournament: ${league}.
        For each match, predict the score, the winner, and give a 1-sentence tactical reason.
        
        Matches:
        ${matchList}

        Output in ${language === 'de' ? 'German' : 'English'}.
        Use the exact ID provided in the input.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        fixtureId: { type: Type.STRING },
                        predictedHomeScore: { type: Type.NUMBER },
                        predictedAwayScore: { type: Type.NUMBER },
                        confidence: { type: Type.NUMBER, description: "1-10" },
                        reasoning: { type: Type.STRING },
                        winner: { type: Type.STRING, enum: ['home', 'away', 'draw'] }
                    }
                }
            }
        }
    });

    if (response.text) {
        const rawResults = JSON.parse(response.text) as Partial<BatchMatchPrediction>[];
        return rawResults.map(res => {
            const originalFixture = fixtures.find(f => f.id === res.fixtureId);
            return {
                ...res,
                homeTeam: originalFixture?.homeTeam,
                awayTeam: originalFixture?.awayTeam
            } as BatchMatchPrediction;
        });
    }

    throw new Error("Batch Analysis Failed");
}

export const analyzeTransferFit = async (
    playerName: string,
    targetTeam: Team,
    language: Language
): Promise<TransferAnalysis> => {
     if (!process.env.API_KEY) {
        throw new Error("API_KEY is missing");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `
        Analyze the transfer fit for:
        Player: ${playerName}
        Target Club: ${targetTeam}

        Assess:
        1. Tactical Fit (0-100)
        2. 3 Pros (Strengths)
        3. 3 Cons (Risks)
        4. Estimated Market Value
        5. A short verdict/analysis.
        6. Best tactical role in this team.

        Output in ${language === 'de' ? 'German' : 'English'}.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    playerName: { type: Type.STRING },
                    targetTeam: { type: Type.STRING },
                    fitScore: { type: Type.NUMBER },
                    pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                    cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                    verdict: { type: Type.STRING },
                    tacticalFit: { type: Type.STRING },
                    marketValueEstimate: { type: Type.STRING }
                }
            }
        }
    });

    if (response.text) {
        return JSON.parse(response.text) as TransferAnalysis;
    }

    throw new Error("Transfer Analysis Failed");
}
