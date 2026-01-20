
import { Language } from './types';

export const getWeatherOptions = (language: Language): string[] => {
  if (language === 'de') {
    return [
      "Leicht bewölkt, 14°C",
      "Klarer Himmel, 18°C",
      "Regenschauer, 11°C",
      "Dauerregen, 9°C",
      "Schneefall, -1°C"
    ];
  }
  return [
      "Partly Cloudy, 14°C",
      "Clear Sky, 18°C",
      "Rain Showers, 11°C",
      "Heavy Rain, 9°C",
      "Snowfall, -1°C"
    ];
};

export const TRANSLATIONS = {
  de: {
    app: {
      title: "Bundesliga AI Predictor",
      subtitle: "PREDICTIVE ANALYTICS • XAI • NEURAL CORE",
      version: "v11.5.0-persistent",
      reset: "Reset",
      predict: "Simulation starten",
      recalculate: "Neuberechnung",
      loading: "Simuliere Match-Engine...",
      error: "API Fehler. Bitte Key prüfen.",
      select_prompt: "Initialisiere Parameter...",
      mode_predict: "Analyse-Cockpit",
      mode_backtest: "Backtest-Labor",
      mode_matchday: "Matchday Center",
      mode_portfolio: "Wett-Portfolio",
      mode_scout: "AI Transfer Scout",
      export_pdf: "Report Export (PDF)",
      share_social: "Teilen",
      tooltip_reset: "Alle Eingaben zurücksetzen",
      tooltip_predict: "KI-Analyse für dieses Match starten",
      tooltip_mode_predict: "Einzelspiel-Analyse & Taktik",
      tooltip_mode_matchday: "Kompletter Spieltag & Archiv",
      tooltip_mode_portfolio: "Wettkonto & Statistiken",
      tooltip_mode_backtest: "Modell-Validierung (Vergangenheit)",
      tooltip_mode_scout: "Kaderplanung & Spieler-Analyse",
      tooltip_lang: "Sprache wechseln (DE/EN)",
      tooltip_help: "Dokumentation öffnen",
      tooltip_settings: "Einstellungen",
      level: "Level",
      xp: "XP"
    },
    settings: {
        title: "Einstellungen",
        audio: "Audio-Effekte & TTS",
        animations: "Animationen (Performance)",
        stake: "Standard-Wetteinsatz (€)",
        save: "Speichern",
        reset_db: "Datenbank zurücksetzen"
    },
    news: {
        breaking: "BREAKING NEWS",
        transfer: "Transfer-Gerücht",
        injury: "Verletzungsschock",
        coach: "Trainer-Diskussion",
        headlines: [
            "Top-Torjäger im Fokus von Real Madrid!",
            "Muskelfaserriss: Kapitän fällt 4 Wochen aus.",
            "Trainer fordert mehr Intensität im Training.",
            "Rekord-Transfer bahnt sich an?",
            "Fans planen Choreographie für das Derby."
        ]
    },
    match: {
      title: "Match-Setup",
      cat_de: "Deutschland",
      cat_uk: "UK",
      cat_int: "International",
      cat_cup: "Turniere",
      league_1: "1. Bundesliga",
      league_2: "2. Bundesliga",
      pl: "Premier League",
      champ: "Championship",
      laliga: "La Liga",
      seriea: "Serie A",
      ligue1: "Ligue 1",
      ucl: "Champions League",
      dfb: "DFB-Pokal",
      home: "Heim",
      away: "Gast",
      stadium: "Austragungsort",
      block: "Gäste",
      tooltip_cat_de: "Deutsche Ligen (1. & 2. BL)",
      tooltip_cat_uk: "Englische Ligen (PL & Championship)",
      tooltip_cat_int: "Top-Ligen Europa (ES, IT, FR)",
      tooltip_cat_cup: "Internationale & Nationale Pokale"
    },
    fixtures: {
      title: "Spielplan",
      select: "Analysieren",
      today: "Heute",
      tomorrow: "Morgen"
    },
    context: {
      title: "Kontext & Live-Daten",
      weather: "Wetter & Atmosphäre",
      distance: "Anreise (km)",
      winterBreak: "Kaltstart (nach Pause)",
      homeInjuries: "Kaderstatus Heim",
      awayInjuries: "Kaderstatus Gast",
      squad_strength: "Squad Rating",
      add: "Manuell",
      tactical: "Taktischer Kontext (Trainer, System)",
      tacticalPlaceholder: "z.B. Hohes Pressing, 3-5-2 Formation...",
      placeholderInjury: "Spieler (Grund)",
      distancePlaceholder: "z.B. 450",
      sync_api: "Live-Daten Sync (AI Grounding)",
      api_connected: "Google Search: Aktiv",
      sync_step_1: "Scanne Sport-Portale...",
      sync_step_2: "Analysiere Wetter & Taktik...",
      tooltip_sync: "Verbindet mit Google Search für echte Live-Daten",
      tooltip_injuries: "Füge verletzte Spieler hinzu, um das Rating zu senken",
      referee: "Schiedsrichter",
      strictness: "Strenge",
      cards_per_game: "Karten/Spiel"
    },
    results: {
      loading_title: "Verarbeite Dixon-Coles Matrix...",
      forecast_title: "KI Prognose-Modell",
      confidence: "Konfidenz",
      home: "Heim",
      draw: "Remis",
      away: "Gast",
      score: "Score Prediction",
      explainability_title: "Faktoren-Analyse (SHAP)",
      explainability_desc: "Einflussfaktoren auf die Gewinnwahrscheinlichkeit (Basis: Ligaschnitt).",
      summary_title: "Deep Dive Analyse",
      read_aloud: "Audio-Report abspielen",
      live_button: "Voice Assistant öffnen",
      form_title: "xG Performance Trend",
      form_xg: "xG (Eigene)",
      form_xga: "xGA (Gegner)",
      h2h_title: "Historische Bilanz",
      h2h_desc: "Letzte 5 Duelle",
      radar_title: "Team-Metriken (0-100)",
      radar_attack: "Offensive",
      radar_defense: "Defensive",
      radar_possession: "Kontrolle",
      radar_intensity: "Physis",
      timeline_title: "Spielverlauf (Simulation)",
      key_battle_title: "Key Matchup",
      lineup_title: "Voraussichtliche Aufstellung (KI)",
      lineup_hint: "Tipp: Klicke auf Spieler für Details",
      momentum_title: "Game Flow (Momentum)",
      tab_overview: "Übersicht",
      tab_tactics: "Taktik & Aufstellung",
      tab_simulation: "Simulation",
      add_to_slip: "Auf Prognose wetten",
      tooltip_share: "Ergebnis teilen",
      tooltip_export: "Als PDF drucken",
      tooltip_read: "Analyse vorlesen lassen",
      view_essential: "Ansicht: Dashboard",
      view_expert: "Ansicht: Expert",
      community_poll: "Community Tendenz"
    },
    backtest: {
      title: "Modell-Validierung",
      select_date: "Referenz-Datum",
      run_test: "Backtest starten",
      actual_result: "Reales Ergebnis",
      model_accuracy: "Brier Score (Genauigkeit)",
      interpretation: "Score < 0.25 = Hohe Präzision"
    },
    live: {
      title: "AI Co-Trainer",
      connecting: "Verbinde mit Neural Core...",
      listening: "Höre zu...",
      speaking: "Analysiere...",
      disconnected: "Standby",
      error: "Verbindungsfehler",
      examples: [
        "Wie beeinflusst der Ausfall von X das Spiel?",
        "Erkläre mir den xG-Wert genauer."
      ]
    },
    value: {
      title: "Value Detector",
      bookmaker: "Markt-Quote",
      implied: "Implied",
      edge: "Modell Edge",
      recommendation: "Signal",
      value_bet: "VALUE FOUND",
      no_value: "Kein Value",
      provider: "Simulierte Live-Daten"
    },
    scenario: {
      title: "Szenario Manager",
      placeholder: "z.B. Frühe Rote Karte für Heim...",
      desc: "Simuliere Game-Changer Ereignisse in Echtzeit.",
      active: "Szenario Aktiv"
    },
    heatmap: {
      title: "Gefahrenzonen (xG)",
      desc: "Bereiche mit höchster Torwahrscheinlichkeit."
    },
    social: {
      title: "Social Share",
      copy: "Text kopieren",
      copied: "Kopiert!",
      desc: "KI-generierter Content für deine Community."
    },
    docs: {
      title: "Knowledge Base",
      manual: "Benutzerhandbuch",
      wiki: "Wiki & Methodik",
      changelog: "Changelog"
    },
    standings: {
      title: "Live Tabelle",
      rank: "#",
      team: "Verein",
      pts: "Pkt",
      gd: "TD",
      form: "Trend"
    },
    footer: {
      system_status: "SYSTEM",
      api_ok: "ONLINE",
      latency: "PING",
      model: "CORE"
    },
    matchday: {
        title: "Matchday Command Center",
        analyze_all: "Gesamten Spieltag analysieren",
        analyzing: "Berechne 9 Begegnungen...",
        save_archive: "Ergebnisse Speichern & Überwachen",
        validate: "Wochenende abschließen (Resultate prüfen)",
        simulating: "Simuliere Live-Ticker...",
        history_title: "Prognose-Archiv & Performance",
        accuracy: "Trefferquote (Tendenz)",
        perfect: "Exakte Ergebnisse",
        no_history: "Keine gespeicherten Analysen vorhanden.",
        tab_preview: "Vorschau & Prognose",
        tab_archive: "Archiv & Validierung",
        tab_results: "Ergebnisse & Historie",
        select_season: "Saison wählen",
        current_season: "Aktuelle Saison",
        load_results: "Ergebnisse laden",
        tooltip_analyze: "Startet Batch-Analyse für alle Spiele",
        tooltip_save: "Sichert Prognosen im Verlauf",
        tooltip_validate: "Simuliert echte Ergebnisse mit Live-Ticker",
        clear_history: "Archiv leeren"
    },
    betting: {
        dashboard: "Portfolio Manager",
        bankroll: "Bankroll",
        roi: "ROI",
        open_bets: "Offene Wetten",
        history: "Wett-Historie",
        slip_title: "Wettschein",
        stake: "Einsatz (€)",
        place_bet: "Wette platzieren",
        potential_return: "Möglicher Gewinn",
        empty_slip: "Schein leer",
        settle: "Auswerten (Sim)",
        won: "GEWONNEN",
        lost: "VERLOREN"
    },
    player: {
        stats: "Saison-Statistiken",
        rating: "Avg. Rating",
        condition: "Fitness",
        value: "Marktwert",
        matches: "Spiele",
        goals: "Tore/Assists"
    },
    scout: {
        title: "AI Transfer Scout",
        input_title: "Spieler-Analyse",
        player_name: "Name des Spielers",
        target_team: "Zielverein",
        analyze: "Fit prüfen",
        analyzing: "Scoute Spieler...",
        fit_score: "Tactical Fit Score",
        verdict: "KI Urteil",
        pros: "Stärken & Synergien",
        cons: "Risiken",
        market_value: "Geschätzter Wert",
        tactical_fit: "Taktische Rolle"
    },
    manual_content: [
      {
        title: "1. Modus-Übersicht & Navigation",
        content: "Die Anwendung verfügt über fünf spezialisierte Hauptmodule, die über die obere Navigationsleiste erreichbar sind:",
        steps: [
          "Analyse-Cockpit: Das Herzstück für detaillierte Einzelspiel-Analysen, Taktik und Simulationen.",
          "Matchday Center: Ein Manager-Tool zur Überwachung und Simulation kompletter Spieltage (Bulk-Analyse).",
          "Wett-Portfolio: Ein virtuelles Bankroll-Management-System zur Verfolgung von Value-Bets und ROI.",
          "AI Transfer Scout: Ein Scouting-Tool zur Bewertung der taktischen Eignung von Spielern für bestimmte Vereine.",
          "Einstellungen: Konfiguration von Audio, Animationen und Reset-Funktionen."
        ]
      },
      {
        title: "2. Match-Setup & Konfiguration",
        content: "Bevor eine Analyse gestartet werden kann, müssen die Rahmenbedingungen definiert werden:",
        steps: [
          "Liga-Wahl: Nutzen Sie die Tabs (Deutschland, UK, International, Turniere), um den Wettbewerb zu wählen.",
          "Team-Selektion: Wählen Sie Heim- und Gastmannschaft. Das System lädt automatisch das korrekte Stadion.",
          "Live-Daten Sync: Klicken Sie auf 'Live-Daten Sync', um via Gemini Grounding (Google Suche) aktuelle Verletztenlisten und Wetterdaten abzurufen.",
          "Schiedsrichter & Kontext: Wählen Sie den Schiedsrichter aus, um dessen Strenge (Kartenstatistik) in die Simulation einzubeziehen."
        ]
      },
      {
        title: "3. Analyse-Cockpit & Interpretation",
        content: "Nach Klick auf 'Simulation starten' generiert die KI einen umfassenden Bericht:",
        steps: [
          "Scoreboard: Zeigt die berechneten Gewinnwahrscheinlichkeiten (Heim/Remis/Gast) und das wahrscheinlichste Ergebnis.",
          "Community Tendenz: Ein Balken, der zeigt, wie andere User (simuliert) tippen - hilfreich für Contrarian Betting.",
          "View Modes: Schalten Sie oben rechts zwischen 'LITE' (Dashboard) und 'PRO' (Expert) um, um die Detailtiefe zu steuern.",
          "SHAP-Werte: Erklärt mathematisch, warum das Ergebnis so ausfällt (z.B. '+15% durch Heimstärke').",
          "Momentum-Graph: Visualisiert den erwarteten Spielverlauf über 90 Minuten."
        ]
      },
      {
        title: "4. Gamification & Karriere",
        content: "Das System belohnt erfolgreiche Analysen mit einem Fortschrittssystem:",
        steps: [
          "Manager Level: Oben im Header sehen Sie Ihr aktuelles Level und den XP-Fortschritt.",
          "XP verdienen: Platzieren Sie erfolgreiche virtuelle Wetten im Portfolio-Modus, um Erfahrungspunkte (XP) zu sammeln.",
          "Level-Ups: Höhere Level symbolisieren Ihre Expertise als Daten-Analyst.",
          "Speicherung: Ihr Fortschritt wird lokal im Browser gespeichert, sodass Sie beim nächsten Besuch nahtlos weitermachen können."
        ]
      }
    ],
    wiki_content: [
      {
        category: "Algorithmik & Mathematik",
        items: [
          {
            term: "Dixon-Coles Modell",
            def: "Eine Weiterentwicklung der Poisson-Verteilung für Fußballergebnisse. Es korrigiert zwei Schwächen einfacher Modelle: 1. Die Abhängigkeit zwischen Heim- und Auswärtstoren. 2. Den Zeitfaktor (Time Decay)."
          },
          {
            term: "SHAP (Shapley Additive exPlanations)",
            def: "Ein Verfahren aus der Spieltheorie zur Erklärung von 'Black-Box'-KI-Modellen. Es weist jedem Input-Feature (z.B. 'Heimvorteil') einen 'Marginalbeitrag' zu."
          },
          {
            term: "Monte Carlo Simulation",
            def: "Ein stochastisches Verfahren, bei dem das Spiel tausendfach virtuell 'durchgespielt' wird, um eine Wahrscheinlichkeitsverteilung zu erhalten."
          }
        ]
      },
      {
        category: "Gamification & Features",
        items: [
          {
            term: "XP (Experience Points)",
            def: "Erfahrungspunkte, die durch gewonnene Wetten generiert werden. Die Formel basiert auf dem Profit: XP = 50 + (Profit * 0.1)."
          },
          {
            term: "Community Poll",
            def: "Ein Indikator für die 'Weisheit der Masse'. Er zeigt die prozentuale Verteilung der Tipps der öffentlichen Community an. Abweichungen zum KI-Modell können 'Value' signalisieren."
          },
          {
            term: "Persistence Layer",
            def: "Die Technologie (LocalStorage), die sicherstellt, dass Ihre Wetten, Bankroll und Ihr Level auch nach dem Schließen des Browser-Tabs erhalten bleiben."
          }
        ]
      },
      {
        category: "Wett-Begriffe",
        items: [
          {
            term: "Value Bet",
            def: "Eine Wette, bei der die vom Modell berechnete Wahrscheinlichkeit höher ist als die vom Buchmacher implizierte Wahrscheinlichkeit (Quote)."
          },
          {
            term: "Implied Probability",
            def: "Die Wahrscheinlichkeit, die eine Wettquote ausdrückt. Formel: 1 / Quote."
          },
          {
            term: "Brier Score",
            def: "Ein Maß für die Genauigkeit von Wahrscheinlichkeitsvorhersagen. Je niedriger der Score, desto präziser war das Modell."
          }
        ]
      }
    ],
    changelog_list: [
      {
        version: "v11.5",
        date: "2025-06-10",
        title: "Persistence & Knowledge Update",
        changes: [
          "NEU: Auto-Save für Level, Bankroll & Historie",
          "UPDATE: Erweitertes Handbuch für alle neuen Features",
          "UPDATE: Wiki-Einträge für Gamification-Konzepte"
        ]
      },
      {
        version: "v11.0",
        date: "2025-06-01",
        title: "The Experience Update",
        changes: [
          "NEU: Mobile-First Bottom Sheet Navigation",
          "NEU: Community Voting (Social Proof)",
          "NEU: Gamification System (Manager Level & XP)",
          "NEU: View Modes (Dashboard vs. Expert)"
        ]
      },
      {
        version: "v10.0",
        date: "2025-05-15",
        title: "The Media & Management Update",
        changes: [
          "NEU: Globale Settings (Audio, Animation, Theme)",
          "NEU: News Ticker Engine im Matchday Center",
          "NEU: AI Transfer Scout (Kaderplanung)",
          "NEU: Live-Ticker Simulation (Echtzeit-Events)"
        ]
      },
      {
        version: "v9.0",
        date: "2025-04-20",
        title: "Simulation & Immersion Update",
        changes: [
          "NEU: Schiedsrichter-Analyse (Referee Impact)",
          "NEU: Dynamic Theme Engine (Vereinsfarben)",
          "NEU: Momentum-Graph (Spielverlauf)",
          "NEU: Erweiterung intern. Ligen (Ligue 1, Serie A)"
        ]
      },
      {
        version: "v8.0",
        date: "2025-03-10",
        title: "Virtual Betting & Portfolio",
        changes: [
          "NEU: Portfolio Manager (Bankroll Management)",
          "NEU: Interaktiver Wettschein & ROI-Tracking",
          "NEU: Player Deep-Dive Modals (Statistiken)"
        ]
      },
      {
        version: "v7.0",
        date: "2025-02-22",
        title: "International Expansion",
        changes: [
          "NEU: Premier League & Championship Support",
          "NEU: Champions League & DFB Pokal Modi",
          "NEU: Matchday Command Center (Bulk Analyse)"
        ]
      },
      {
        version: "v6.0",
        date: "2025-02-01",
        title: "Visual Tactics Update",
        changes: [
          "NEU: Taktische Aufstellung (Lineup Visualizer)",
          "NEU: Key Battle Analyse (Spieler-Vergleich)",
          "NEU: Match Timeline Simulation (Drehbuch)"
        ]
      },
      {
        version: "v5.0",
        date: "2025-01-15",
        title: "Voice & Real-time Update",
        changes: [
          "NEU: Gemini Live Assistant (Sprachsteuerung)",
          "NEU: Live-Daten Sync via Google Search Grounding",
          "NEU: Text-to-Speech (Audio Report)"
        ]
      },
      {
        version: "v4.0",
        date: "2024-12-10",
        title: "Data Depth Update",
        changes: [
          "NEU: Historische Datenbank & Saison-Archiv",
          "NEU: Value-Betting Indikator (Quoten-Vergleich)",
          "NEU: Szenario-Manager (What-If Analyse)"
        ]
      },
      {
        version: "v3.0",
        date: "2024-11-20",
        title: "Explainable AI Update",
        changes: [
          "NEU: SHAP-Werte Visualisierung",
          "NEU: Detaillierte Begründungen im Info-Fenster",
          "NEU: Kader-Stärke Rechner (Squad Value Impact)"
        ]
      },
      {
        version: "v2.0",
        date: "2024-10-05",
        title: "Core Algorithm Update",
        changes: [
          "NEU: Implementierung Dixon-Coles Logik",
          "NEU: 2. Bundesliga Integration",
          "NEU: Backtesting-Modul (Brier Score)"
        ]
      },
      {
        version: "v1.0",
        date: "2024-09-01",
        title: "Initial Release",
        changes: [
          "Basis Poisson-Verteilung Modell",
          "Grundlegende Match-Prognose (1. Bundesliga)",
          "Einfache Team-Auswahl",
          "Dark Mode UI"
        ]
      }
    ]
  },
  en: {
    app: {
      title: "Bundesliga AI Predictor",
      subtitle: "PREDICTIVE ANALYTICS • XAI • NEURAL CORE",
      version: "v11.5.0-persistent",
      reset: "Reset",
      predict: "Run Simulation",
      recalculate: "Recalculate",
      loading: "Simulating Match Engine...",
      error: "API Error. Check Key.",
      select_prompt: "Initialize Parameters...",
      mode_predict: "Analysis Cockpit",
      mode_backtest: "Backtest Lab",
      mode_matchday: "Matchday Center",
      mode_portfolio: "Betting Portfolio",
      mode_scout: "AI Transfer Scout",
      export_pdf: "Export Report (PDF)",
      share_social: "Share",
      tooltip_reset: "Reset all inputs",
      tooltip_predict: "Start AI analysis for match",
      tooltip_mode_predict: "Single Match Analysis",
      tooltip_mode_matchday: "Full Matchday & Archive",
      tooltip_mode_portfolio: "Betting Account & Stats",
      tooltip_mode_backtest: "Model Validation (Past)",
      tooltip_mode_scout: "Squad Planning & Player Analysis",
      tooltip_lang: "Switch Language",
      tooltip_help: "Open Documentation",
      tooltip_settings: "Settings",
      level: "Level",
      xp: "XP"
    },
    settings: {
        title: "Settings",
        audio: "Audio Effects & TTS",
        animations: "Animations (Performance)",
        stake: "Default Stake (€)",
        save: "Save Preferences",
        reset_db: "Reset Database"
    },
    news: {
        breaking: "BREAKING NEWS",
        transfer: "Transfer Rumor",
        injury: "Injury Shock",
        coach: "Manager Talk",
        headlines: [
            "Top scorer linked with Real Madrid move!",
            "Captain out for 4 weeks with muscle tear.",
            "Coach demands higher intensity in training.",
            "Record transfer incoming?",
            "Fans planning massive choreography for derby."
        ]
    },
    match: {
      title: "Match Setup",
      cat_de: "Germany",
      cat_uk: "UK",
      cat_int: "International",
      cat_cup: "Cups",
      league_1: "1. Bundesliga",
      league_2: "2. Bundesliga",
      pl: "Premier League",
      champ: "Championship",
      laliga: "La Liga",
      seriea: "Serie A",
      ligue1: "Ligue 1",
      ucl: "Champions League",
      dfb: "DFB-Pokal",
      home: "Home",
      away: "Away",
      stadium: "Venue",
      block: "Away Sector",
      tooltip_cat_de: "German Leagues",
      tooltip_cat_uk: "UK Leagues",
      tooltip_cat_int: "Top European Leagues",
      tooltip_cat_cup: "Cups & Tournaments"
    },
    fixtures: {
      title: "Schedule",
      select: "Analyze",
      today: "Today",
      tomorrow: "Tomorrow"
    },
    context: {
      title: "Context & Live Data",
      weather: "Weather & Atmo",
      distance: "Travel (km)",
      winterBreak: "Cold Start",
      homeInjuries: "Squad Status Home",
      awayInjuries: "Squad Status Away",
      squad_strength: "Squad Rating",
      add: "Manual",
      tactical: "Tactical Context",
      tacticalPlaceholder: "e.g. High Pressing, 3-5-2 System...",
      placeholderInjury: "Player (Reason)",
      distancePlaceholder: "e.g. 450",
      sync_api: "Live Data Sync (AI Grounding)",
      api_connected: "Google Search: Active",
      sync_step_1: "Scanning Sports Portals...",
      sync_step_2: "Analyzing Weather & Tactics...",
      tooltip_sync: "Connect to Google Search for real live data",
      tooltip_injuries: "Add injured players to lower rating",
      referee: "Referee",
      strictness: "Strictness",
      cards_per_game: "Cards/Game"
    },
    results: {
      loading_title: "Processing Dixon-Coles Matrix...",
      forecast_title: "AI Forecast Model",
      confidence: "Confidence",
      home: "Home",
      draw: "Draw",
      away: "Away",
      score: "Score Prediction",
      explainability_title: "Factor Analysis (SHAP)",
      explainability_desc: "Factors influencing win probability vs league average.",
      summary_title: "Deep Dive Analysis",
      read_aloud: "Play Audio Report",
      live_button: "Open Voice Assistant",
      form_title: "xG Performance Trend",
      form_xg: "xG (For)",
      form_xga: "xGA (Against)",
      h2h_title: "Historical Record",
      h2h_desc: "Last 5 Meetings",
      radar_title: "Team Metrics (0-100)",
      radar_attack: "Attack",
      radar_defense: "Defense",
      radar_possession: "Control",
      radar_intensity: "Physicality",
      timeline_title: "Match Simulation",
      key_battle_title: "Key Matchup",
      lineup_title: "Predicted Lineup (AI)",
      lineup_hint: "Tip: Click players for details",
      momentum_title: "Game Flow (Momentum)",
      tab_overview: "Overview",
      tab_tactics: "Tactics & Lineup",
      tab_simulation: "Simulation",
      add_to_slip: "Bet on Prediction",
      tooltip_share: "Share Result",
      tooltip_export: "Print as PDF",
      tooltip_read: "Read analysis aloud",
      view_essential: "View: Dashboard",
      view_expert: "View: Expert",
      community_poll: "Community Poll"
    },
    backtest: {
      title: "Model Validation",
      select_date: "Reference Date",
      run_test: "Run Backtest",
      actual_result: "Real Result",
      model_accuracy: "Brier Score (Accuracy)",
      interpretation: "Score < 0.25 = High Precision"
    },
    live: {
      title: "AI Co-Coach",
      connecting: "Connecting to Neural Core...",
      listening: "Listening...",
      speaking: "Analyzing...",
      disconnected: "Standby",
      error: "Connection Error",
      examples: [
        "How does the injury of X affect the game?",
        "Explain the xG value in detail."
      ]
    },
    value: {
      title: "Value Detector",
      bookmaker: "Market Odds",
      implied: "Implied",
      edge: "Model Edge",
      recommendation: "Signal",
      value_bet: "VALUE FOUND",
      no_value: "No Value",
      provider: "Simulated Live Data"
    },
    scenario: {
      title: "Scenario Manager",
      placeholder: "e.g. Early Red Card for Home...",
      desc: "Simulate Game-Changer events in real-time.",
      active: "Scenario Active"
    },
    heatmap: {
      title: "Danger Zones (xG)",
      desc: "Areas with highest scoring probability."
    },
    social: {
      title: "Social Share",
      copy: "Copy Text",
      copied: "Copied!",
      desc: "AI-generated content for your community."
    },
    docs: {
      title: "Knowledge Base",
      manual: "User Manual",
      wiki: "Methodology & Wiki",
      changelog: "System Changelog"
    },
    standings: {
      title: "Live Table",
      rank: "#",
      team: "Team",
      pts: "Pts",
      gd: "GD",
      form: "Form"
    },
    footer: {
      system_status: "SYSTEM",
      api_ok: "ONLINE",
      latency: "PING",
      model: "CORE"
    },
    matchday: {
        title: "Matchday Command Center",
        analyze_all: "Analyze Full Matchday",
        analyzing: "Calculating 9 fixtures...",
        save_archive: "Save & Monitor Results",
        validate: "Close Matchday (Simulate Results)",
        simulating: "Simulating Live-Ticker...",
        history_title: "Prediction Archive & Performance",
        accuracy: "Accuracy (Tendency)",
        perfect: "Exact Scores",
        no_history: "No archived predictions found.",
        tab_preview: "Preview & Forecast",
        tab_archive: "Archive & Validation",
        tab_results: "Results & History",
        select_season: "Select Season",
        current_season: "Current Season",
        load_results: "Load Results",
        tooltip_analyze: "Start batch analysis",
        tooltip_save: "Save predictions",
        tooltip_validate: "Simulate real results with Live Ticker",
        clear_history: "Clear Archive"
    },
    betting: {
        dashboard: "Portfolio Manager",
        bankroll: "Bankroll",
        roi: "ROI",
        open_bets: "Open Bets",
        history: "Bet History",
        slip_title: "Bet Slip",
        stake: "Stake (€)",
        place_bet: "Place Bet",
        potential_return: "Pot. Return",
        empty_slip: "Slip Empty",
        settle: "Settle (Sim)",
        won: "WON",
        lost: "LOST"
    },
    player: {
        stats: "Season Stats",
        rating: "Avg. Rating",
        condition: "Condition",
        value: "Value",
        matches: "Matches",
        goals: "Goals/Assists"
    },
    scout: {
        title: "AI Transfer Scout",
        input_title: "Player Analysis",
        player_name: "Player Name",
        target_team: "Target Club",
        analyze: "Check Fit",
        analyzing: "Scouting Player...",
        fit_score: "Tactical Fit Score",
        verdict: "AI Verdict",
        pros: "Strengths & Synergies",
        cons: "Risks",
        market_value: "Est. Value",
        tactical_fit: "Tactical Role"
    },
    manual_content: [
      {
        title: "1. Mode Overview & Navigation",
        content: "The application features five specialized modules accessible via the top navigation bar:",
        steps: [
          "Analysis Cockpit: The core for detailed single-match analysis, tactics, and simulation.",
          "Matchday Center: A manager tool for monitoring and simulating full matchdays (bulk analysis).",
          "Betting Portfolio: A virtual bankroll management system to track value bets and ROI.",
          "AI Transfer Scout: A scouting tool to assess the tactical fit of players for specific clubs.",
          "Settings: Configuration of Audio, Animations and Reset functions."
        ]
      },
      {
        title: "2. Match Setup & Configuration",
        content: "Before starting an analysis, define the framework conditions:",
        steps: [
          "League Selection: Use tabs (Germany, UK, International, Cups) to choose the competition.",
          "Team Selection: Select Home and Away teams. The system automatically loads the correct venue.",
          "Live Data Sync: Click 'Live Data Sync' to retrieve current injury lists and weather via Gemini Grounding (Google Search).",
          "Referee & Context: Select the referee to include their strictness (card stats) in the simulation."
        ]
      },
      {
        title: "3. Analysis Cockpit & Interpretation",
        content: "Clicking 'Run Simulation' generates a comprehensive AI report:",
        steps: [
          "Scoreboard: Shows calculated win probabilities (Home/Draw/Away) and the most likely score.",
          "Community Poll: Shows how other users (simulated) are betting - useful for contrarian strategies.",
          "View Modes: Toggle between 'LITE' (Dashboard) and 'PRO' (Expert) in the top right corner.",
          "SHAP Values: Mathematically explains why the result is predicted (e.g., '+15% due to Home Strength').",
          "Momentum Chart: Visualizes expected game flow over 90 minutes (Dominance phases)."
        ]
      },
      {
        title: "4. Gamification & Career",
        content: "The system rewards successful analysis with a progression system:",
        steps: [
          "Manager Level: Check your Level and XP progress in the header.",
          "Earning XP: Place successful virtual bets in the Portfolio mode to gain Experience Points (XP).",
          "Level Ups: Higher levels symbolize your expertise as a data analyst.",
          "Persistence: Your progress is saved locally in the browser, so you can continue where you left off."
        ]
      }
    ],
    wiki_content: [
      {
        category: "Algorithms & Math",
        items: [
          {
            term: "Dixon-Coles Model",
            def: "An extension of the Poisson distribution for football scores. It corrects two main weaknesses: 1. Dependency between home and away goals. 2. Time Decay."
          },
          {
            term: "SHAP (Shapley Additive exPlanations)",
            def: "A game-theoretic approach to explain 'Black Box' AI models. It assigns a 'marginal contribution' to each input feature."
          },
          {
            term: "Monte Carlo Simulation",
            def: "A stochastic method where the match is played virtually thousands of times to generate a probability distribution."
          }
        ]
      },
      {
        category: "Gamification & Features",
        items: [
          {
            term: "XP (Experience Points)",
            def: "Points awarded for winning bets. Formula is roughly based on profit: XP = 50 + (Profit * 0.1)."
          },
          {
            term: "Community Poll",
            def: "An indicator of the 'Wisdom of the Crowd'. Shows percentage distribution of public bets. Divergence from the AI model can indicate 'Value'."
          },
          {
            term: "Persistence Layer",
            def: "Technology (LocalStorage) ensuring your bets, bankroll, and level are saved even after closing the browser tab."
          }
        ]
      },
      {
        category: "Betting Terms",
        items: [
          {
            term: "Value Bet",
            def: "A bet where the model's calculated probability is higher than the implied probability of the bookmaker's odds."
          },
          {
            term: "Implied Probability",
            def: "The probability expressed by odds. Formula: 1 / Odds."
          },
          {
            term: "Brier Score",
            def: "A measure of the accuracy of probabilistic predictions. Lower is better."
          }
        ]
      }
    ],
    changelog_list: [
      {
        version: "v11.5",
        date: "2025-06-10",
        title: "Persistence & Knowledge Update",
        changes: [
          "NEW: Auto-Save for Level, Bankroll & History",
          "UPDATE: Expanded Manual covering all new features",
          "UPDATE: Wiki entries for Gamification concepts"
        ]
      },
      {
        version: "v11.0",
        date: "2025-06-01",
        title: "The Experience Update",
        changes: [
          "NEW: Mobile-First Bottom Sheet Navigation",
          "NEW: Community Voting (Social Proof)",
          "NEW: Gamification System (Manager Level & XP)",
          "NEW: View Modes (Dashboard vs. Expert)"
        ]
      },
      {
        version: "v10.0",
        date: "2025-05-15",
        title: "The Media & Management Update",
        changes: [
          "NEW: Global App Settings (Audio, Animation, Theme)",
          "NEW: News Ticker in Matchday Center",
          "NEW: AI Transfer Scout Module",
          "NEW: Simulated Live-Ticker Engine"
        ]
      },
      {
        version: "v9.0",
        date: "2025-04-20",
        title: "Simulation & Immersion Update",
        changes: [
          "NEW: Referee Analytics & Impact Factor",
          "NEW: Dynamic Team Color Theme Engine",
          "NEW: Game Momentum Chart",
          "NEW: Expanded DB (Ligue 1, Serie A)"
        ]
      },
      {
        version: "v8.0",
        date: "2025-03-10",
        title: "Virtual Betting & Portfolio",
        changes: [
          "NEW: Portfolio Manager (Bankroll)",
          "NEW: Interactive Betting Slip & ROI",
          "NEW: Player Deep-Dive Modals"
        ]
      },
      {
        version: "v7.0",
        date: "2025-02-22",
        title: "International Expansion",
        changes: [
          "NEW: Premier League & Championship Support",
          "NEW: Champions League & Cup Logic",
          "NEW: Matchday Command Center"
        ]
      },
      {
        version: "v6.0",
        date: "2025-02-01",
        title: "Visual Tactics Update",
        changes: [
          "NEW: Lineup Visualizer",
          "NEW: Key Battle Analysis",
          "NEW: Match Timeline Simulation"
        ]
      },
      {
        version: "v5.0",
        date: "2025-01-15",
        title: "Voice & Real-time Update",
        changes: [
          "NEW: Gemini Live Assistant Integration",
          "NEW: Live Data Sync via Google Search Grounding",
          "NEW: Text-to-Speech Reporting"
        ]
      },
      {
        version: "v4.0",
        date: "2024-12-10",
        title: "Data Depth Update",
        changes: [
          "NEW: Historical Database & Archive",
          "NEW: Value Betting Indicator",
          "NEW: Scenario Manager (What-If)"
        ]
      },
      {
        version: "v3.0",
        date: "2024-11-20",
        title: "Explainable AI Update",
        changes: [
          "NEW: SHAP Value Visualization",
          "NEW: Info-Window Explanations",
          "NEW: Squad Value Impact Calculator"
        ]
      },
      {
        version: "v2.0",
        date: "2024-10-05",
        title: "Core Algorithm Update",
        changes: [
          "NEW: Dixon-Coles Logic Implementation",
          "NEW: 2. Bundesliga Integration",
          "NEW: Backtesting Module"
        ]
      },
      {
        version: "v1.0",
        date: "2024-09-01",
        title: "Initial Release",
        changes: [
          "Basic Poisson Distribution Model",
          "Prediction Core (1. Bundesliga)",
          "Basic Team Selection",
          "Dark Mode UI"
        ]
      }
    ]
  }
};
