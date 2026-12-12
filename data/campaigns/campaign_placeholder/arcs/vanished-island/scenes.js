export const scenes = [

    {
        id: "scene_missing_ships_investigation",
        title: "The Missing Ships",
        label: "Missing Ships Investigation",
        type: "investigation",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",
        status: "completed",

        summary:
            "The party accepted a harbor investigation concerning multiple ships that vanished after leaving port.",

        outcome:
            "The party secured a vessel and convinced sailors searching for missing crewmates to join the expedition.",

        relatedLocations: ["location_harbor"],
        relatedThreads: ["thread_missing_ships"],
    },

    {
        id: "scene_impossible_island",
        title: "The Impossible Island",
        label: "Impossible Island",
        type: "discovery",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",
        status: "completed",

        summary:
            "The party discovered that an island remained fixed at the same angle from the ship regardless of course changes.",

        outcome:
            "Recognizing magical interference, the expedition deliberately sailed toward the island.",

        relatedLocations: ["location_open_water"],
        relatedThreads: [
            "thread_missing_ships",
            "thread_island_distortion",
        ],
    },

    {
        id: "scene_cardinal_complex_discovery",
        title: "The Four Pyramids",
        label: "Cardinal Complex Discovery",
        type: "exploration",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",
        status: "interrupted",

        summary:
            "The party discovered four cardinal pyramids surrounding a dry central fountain before a flare from the ship interrupted the investigation.",

        relatedLocations: ["location_cardinal_complex"],
        relatedThreads: [
            "thread_cardinal_complex",
            "thread_island_distortion",
        ],
    },

    {
        id: "scene_race_to_the_ship",
        title: "Race to the Ship",
        label: "Race to the Ship",
        type: "crisis",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",
        status: "completed",

        opening:
            "Another flash burns above the distant treeline—the fading light of the ship's signal flare. Whatever is happening at the shore is happening now.",

        summary:
            "The party races from the ceremonial clearing through the jungle after seeing a flare launched from their ship.",

        pressure:
            "Time is passing differently between the island interior and the surrounding water.",

        objectives: [
            "Reach the shoreline",
            "Assess the condition of the ship and crew",
            "Repel or negotiate with the merfolk",
            "Prevent the expedition vessel from being lost",
        ],

        gmBeats: [
            "Show signs that the return journey feels longer or shorter than expected.",
            "Let the sounds of conflict become audible before the ship becomes visible.",
            "Reveal that the ship is under merfolk attack.",
            "Indicate that the sailors may have experienced more time than the party did.",
        ],

        relatedLocations: [
            "location_cardinal_complex",
            "location_jungle",
            "location_island_shore",
        ],

        relatedFactions: [
            "faction_expedition_sailors",
            "faction_merfolk",
        ],

        relatedThreads: [
            "thread_ship_under_attack",
            "thread_time_dilation",
        ],
    },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_ship_aftermath",
    "title": "The Empty Berth",
    "label": "The Empty Berth",
    "type": "discovery",
    "status": "available",
    "summary": "The ship survives the attack, but a sailor has been carried away.",
    "opening": "The ship survives the attack, but a sailor has been carried away.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Find the captive sailor",
      "Stabilize the ship",
      "Trace the attackers’ retreat"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_island_shore"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_whirlpool_passage",
    "title": "The Current That Swallows",
    "label": "The Current That Swallows",
    "type": "discovery",
    "status": "available",
    "summary": "The current is a deliberate transport portal, not a natural deathtrap.",
    "opening": "The current is a deliberate transport portal, not a natural deathtrap.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Recognize its repeating rhythm",
      "Choose a safe approach",
      "Enter or seek an alternate route"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_portal_approach"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_receiving_bay_handoff",
    "title": "Receiving Bay Seven",
    "label": "Receiving Bay Seven",
    "type": "discovery",
    "status": "available",
    "summary": "An apologetic official asks a proud sahuagin captain to put down his abducted passenger.",
    "opening": "An apologetic official asks a proud sahuagin captain to put down his abducted passenger.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Recover the sailor",
      "Meet Ilyr Venn and Grukk",
      "Obtain water-breathing aid"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_receiving_bay"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_guest_not_prisoner",
    "title": "A Guest, Not a Prisoner",
    "label": "A Guest, Not a Prisoner",
    "type": "discovery",
    "status": "available",
    "summary": "The sailor receives care while the party challenges the retrieval program.",
    "opening": "The sailor receives care while the party challenges the retrieval program.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Confirm the sailor’s condition",
      "Learn visitor procedures",
      "Ask about other captives"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_visitors_quarters"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_ledger_of_arrivals",
    "title": "The Ledger of Arrivals",
    "label": "The Ledger of Arrivals",
    "type": "investigation",
    "status": "available",
    "summary": "Some missing ships have records; other entries were erased.",
    "opening": "Some missing ships have records; other entries were erased.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Compare manifests",
      "Find witnesses",
      "Identify suspicious transfers"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_question_of_surface",
    "title": "The Question of the Surface",
    "label": "The Question of the Surface",
    "type": "discovery",
    "status": "available",
    "summary": "The party’s testimony matters to a divided civilization.",
    "opening": "The party’s testimony matters to a divided civilization.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Hear restoration arguments",
      "Challenge suppression",
      "Choose whether to testify"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_civic_forum"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_confiscated_cargo",
    "title": "The Confiscated Cargo",
    "label": "The Confiscated Cargo",
    "type": "investigation",
    "status": "available",
    "summary": "A covert transfer threatens evidence from missing vessels.",
    "opening": "A covert transfer threatens evidence from missing vessels.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Intercept transfer",
      "Protect witnesses",
      "Choose stealth, diplomacy or combat"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_cargo_repository"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "scene_four_silent_towers",
    "title": "The Four Silent Towers",
    "label": "The Four Silent Towers",
    "type": "discovery",
    "status": "available",
    "summary": "Ancient plans reveal that four ruined pyramids could restore the option of ascent.",
    "opening": "Ancient plans reveal that four ruined pyramids could restore the option of ascent.",
    "pressure": "Surface evidence is contested and may be concealed or moved.",
    "objectives": [
      "Learn each pyramid’s role",
      "Understand that restoration is not authorization"
    ],
    "gmBeats": [
      "Present a choice rather than a mandatory next scene",
      "Let faction motives be visible through behavior"
    ],
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence",
      "thread_evidence_suppression"
    ]
  }
];
