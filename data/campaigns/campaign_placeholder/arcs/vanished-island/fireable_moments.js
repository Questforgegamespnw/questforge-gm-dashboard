export const fireableMoments = [
    {
        id: "moment_return_journey_feels_wrong",
        title: "The Return Journey Feels Wrong",
        label: "Return Journey Feels Wrong",
        type: "environmental-reveal",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        trigger:
            "Fire while the party races from the cardinal complex toward the shore.",

        text:
            "The trail back should be familiar. Instead, distances stretch and collapse strangely beneath the jungle canopy. No one can agree how long they have been running.",

        relatedLocations: [
            "location_cardinal_complex",
            "location_jungle"
        ],

        relatedThreads: ["thread_time_dilation"]
    },

    {
        id: "moment_battle_reaches_the_jungle",
        title: "The Battle Reaches the Jungle",
        label: "Sounds from the Shore",
        type: "approach-reveal",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        trigger:
            "Fire shortly before the party reaches the shoreline.",

        text:
            "The surf is still hidden beyond the trees when the first sounds reach you—splintering wood, shouting sailors, and something heavy striking the hull.",

        relatedLocations: [
            "location_jungle",
            "location_island_shore"
        ],

        relatedThreads: ["thread_ship_under_attack"]
    },

    {
        id: "moment_ship_attack_reveal",
        title: "The Ship Under Attack",
        label: "Ship Attack Reveal",
        type: "crisis-reveal",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        trigger:
            "Fire when the party breaks through the jungle and sees the water.",

        text:
            "Your ship sits crooked against its anchor line. Figures move through the water around it, climbing the hull and dragging at the crew. The sailors aboard look exhausted—as though this fight began hours ago.",

        relatedLocations: ["location_island_shore"],

        relatedFactions: [
            "faction_expedition_sailors",
            "faction_merfolk"
        ],

        relatedThreads: [
            "thread_ship_under_attack",
            "thread_time_dilation"
        ]
    },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_water_runs_backward",
    "title": "The Water Runs Backward",
    "label": "The Water Runs Backward",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at portal approach",
    "text": "At the shore, a current cuts against the tide in a perfectly repeating pulse.",
    "relatedLocations": [
      "location_portal_approach"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_stone_beneath_sea",
    "title": "Stone Beneath the Sea",
    "label": "Stone Beneath the Sea",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at portal approach",
    "text": "Regularly spaced carved stones flash beneath the whirlpool.",
    "relatedLocations": [
      "location_portal_approach"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_impossible_descent",
    "title": "The Impossible Descent",
    "label": "The Impossible Descent",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at portal approach",
    "text": "A living city glows far below as the current folds around you.",
    "relatedLocations": [
      "location_portal_approach"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_put_him_down",
    "title": "Please, Put Him Down",
    "label": "Please, Put Him Down",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at receiving bay",
    "text": "“Retrieve does not mean brutally kidnap. Did you consider asking?” “FOR THE DEEP ONES!”",
    "relatedLocations": [
      "location_receiving_bay"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_breathing_gift",
    "title": "The Breathing Gift",
    "label": "The Breathing Gift",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at receiving bay",
    "text": "“Terribly sorry. Here, chew on this. It will help you breathe outside the bay.”",
    "relatedLocations": [
      "location_receiving_bay"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_another_surface_dweller",
    "title": "Another Surface Dweller?",
    "label": "Another Surface Dweller?",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at registry hall",
    "text": "The registry clerk reacts to the visitors as if this is not the first such arrival.",
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_missing_page",
    "title": "The Missing Page",
    "label": "The Missing Page",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at registry hall",
    "text": "A vessel appears in a cargo ledger but its passenger record has been cut out.",
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_witness_recognizes",
    "title": "The Witness Recognizes Something",
    "label": "The Witness Recognizes Something",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at cargo repository",
    "text": "A survivor identifies a personal belonging from another missing vessel.",
    "relatedLocations": [
      "location_cargo_repository"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_unwelcome_question",
    "title": "The Unwelcome Question",
    "label": "The Unwelcome Question",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at civic forum",
    "text": "“If the surface survived, what exactly did our ancestors save us from?”",
    "relatedLocations": [
      "location_civic_forum"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_ancient_descent",
    "title": "The Ancient Descent",
    "label": "The Ancient Descent",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at registry hall",
    "text": "A relief depicts a city deliberately sinking beneath the ocean as water levels rise.",
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_return_was_planned",
    "title": "The Return Was Planned",
    "label": "The Return Was Planned",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at registry hall",
    "text": "A final relief shows the same city ascending; four pyramids feed a central fountain.",
    "relatedLocations": [
      "location_registry_hall"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "moment_evidence_moved",
    "title": "Evidence Is Being Moved",
    "label": "Evidence Is Being Moved",
    "type": "reveal",
    "trigger": "When the party investigates or pressure needs a visible turn at cargo repository",
    "text": "A sealed cargo transfer is ordered before the party can inspect the manifests.",
    "relatedLocations": [
      "location_cargo_repository"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_surface_evidence"
    ]
  }
];