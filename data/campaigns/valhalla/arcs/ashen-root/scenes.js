export const scenes = [
  {
    "id": "scene_ashroot_arrival",
    "title": "Arrival in Veilmark",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-1",
    "type": "investigation",
    "priority": "high",
    "trigger": "After intermission identifies the shared Ashroot return path.",
    "summary": "The expedition expects corruption but finds ordinary town life.",
    "playerFacing": "Timber buildings, smoke, travelers, an ordinary valley settlement.\nOnly one or two mild, verifiable sensory oddities.",
    "gmTruth": "No conspicuous collapse; begin Notice phase.",
    "involvedLocations": [
      "location_ashroot_veilmark"
    ],
    "involvedActors": [
      "actor_ashroot_roth"
    ],
    "involvedFactions": [],
    "clues": [
      "The Shadow Root route leads here; this is a lead, not proof the town is the cause."
    ],
    "outcomes": [],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_square"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "The expedition expects corruption but finds ordinary town life.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-1"
    ]
  },
  {
    "id": "scene_ashroot_square",
    "title": "Ordinary Town Square",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-1",
    "type": "investigation",
    "priority": "high",
    "trigger": "After arrival.",
    "summary": "Orient the party in a community rather than a haunted attraction.",
    "playerFacing": "Merchants trade and townsfolk mingle. Use one small repeated-conversation tell.",
    "gmTruth": "A micro Drift may coexist with a fully ordinary scene.",
    "involvedLocations": [
      "location_ashroot_town_square"
    ],
    "involvedActors": [
      "actor_ashroot_serah",
      "actor_ashroot_roth"
    ],
    "involvedFactions": [],
    "clues": [
      "Repeated phrasing or mismatched sound direction is observable."
    ],
    "outcomes": [],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_silver_quiet"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "Orient the party in a community rather than a haunted attraction.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-1"
    ]
  },
  {
    "id": "scene_ashroot_silver_quiet",
    "title": "The Silver Quiet — Already Paid",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-1",
    "type": "investigation",
    "priority": "high",
    "trigger": "When the party settles at the inn.",
    "summary": "Locked tutorial: keys and evidence of an unwitnessed stay.",
    "playerFacing": "Mara greets them as returning guests. During payment she says: “Oh—you’ve already paid.”",
    "gmTruth": "An actual version of arrival took place; neither player memory nor Mara is false.",
    "involvedLocations": [
      "location_ashroot_silver_quiet"
    ],
    "involvedActors": [
      "actor_ashroot_mara"
    ],
    "involvedFactions": [],
    "clues": [
      "Mara remembers giving them keys.",
      "The keys are already on a PC’s person; do not conjure them before their eyes.",
      "No party member remembers receiving them."
    ],
    "outcomes": [
      "Keys already hang beside the pouch or sit in a pocket. Show one room corroboration: used bed OR unpacked bag."
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_tollen"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "Locked tutorial: keys and evidence of an unwitnessed stay.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-1"
    ]
  },
  {
    "id": "scene_ashroot_tollen",
    "title": "Tollen Validates the Pattern",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-1",
    "type": "investigation",
    "priority": "high",
    "trigger": "After players compare evidence.",
    "summary": "A grounded witness confirms their observations without solving the mystery.",
    "playerFacing": "Tollen listens carefully: “You’re not wrong.”",
    "gmTruth": "He can recognize instability, not iterations.",
    "involvedLocations": [
      "location_ashroot_veilmark"
    ],
    "involvedActors": [
      "actor_ashroot_tollen"
    ],
    "involvedFactions": [],
    "clues": [
      "Tollen has also noticed mismatches."
    ],
    "outcomes": [
      "He says people remember events differently and some details are changing."
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_wrong_people"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "A grounded witness confirms their observations without solving the mystery.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-1"
    ]
  },
  {
    "id": "scene_ashroot_wrong_people",
    "title": "The Wrong People",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-2",
    "type": "investigation",
    "priority": "high",
    "trigger": "Next visit after initial Veilmark investigation.",
    "summary": "Contradictory social memory gains physical support.",
    "playerFacing": "Mara speaks as though this is another stay; people calmly disagree about yesterday.",
    "gmTruth": "Use old threads to reinforce, not unrelated random events.",
    "involvedLocations": [
      "location_ashroot_town_square",
      "location_ashroot_silver_quiet"
    ],
    "involvedActors": [
      "actor_ashroot_mara",
      "actor_ashroot_serah"
    ],
    "involvedFactions": [],
    "clues": [
      "Both incompatible accounts have sincere witnesses."
    ],
    "outcomes": [
      "Give party room to cross-check with their notes."
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_forge"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "Contradictory social memory gains physical support.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-2"
    ]
  },
  {
    "id": "scene_ashroot_forge",
    "title": "The Fix That Happened",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-2",
    "type": "investigation",
    "priority": "high",
    "trigger": "When party investigates forge or an apparently completed repair.",
    "summary": "The result of work exists despite no witnessed process.",
    "playerFacing": "Lerris: “It’s already fixed.”",
    "gmTruth": "Lerris is a coherent Echo, not fabricated or lying.",
    "involvedLocations": [
      "location_ashroot_blacksmith_forge"
    ],
    "involvedActors": [
      "actor_ashroot_lerris"
    ],
    "involvedFactions": [],
    "clues": [
      "Work bears traces consistent with PC contributions.",
      "Lerris remembers a completed collaboration."
    ],
    "outcomes": [
      "Offer one physical trace (soot, familiar tool adjustment or chalk note); he can say “You’re remembering the wrong version.”"
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_mirror"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "The result of work exists despite no witnessed process.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-2"
    ]
  },
  {
    "id": "scene_ashroot_mirror",
    "title": "Mirrors and the Uninvited Answer",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-3",
    "type": "investigation",
    "priority": "high",
    "trigger": "After version discrepancies and before deliberate selection.",
    "summary": "Plausible alternate choices become visible; Loki supplies a philosophical reframe.",
    "playerFacing": "A reflection moves first, choosing differently.",
    "gmTruth": "Loki knows more but should not fully explain the architecture.",
    "involvedLocations": [
      "location_ashroot_mirror_district"
    ],
    "involvedActors": [
      "actor_ashroot_elya"
    ],
    "involvedFactions": [],
    "clues": [
      "Reflections show another plausible action; no action is forced."
    ],
    "outcomes": [
      "Loki scene is detailed in library; keep Chirp parental connection hidden."
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_breach"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "Plausible alternate choices become visible; Loki supplies a philosophical reframe.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-3"
    ]
  },
  {
    "id": "scene_ashroot_breach",
    "title": "Root Breach and First Selection",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-3",
    "type": "investigation",
    "priority": "high",
    "trigger": "Following Mirror District and Loki.",
    "summary": "The party encounters incompatible but coherent versions and must decide which they engage.",
    "playerFacing": "The Root answers with misplaced footsteps and pre-echoes.",
    "gmTruth": "Do not imply there is an objective fake version to expose.",
    "involvedLocations": [
      "location_ashroot_root_breach"
    ],
    "involvedActors": [],
    "involvedFactions": [],
    "clues": [
      "Two versions are internally valid.",
      "Party choice alters what holds."
    ],
    "outcomes": [
      "Present two versions based on an established thread and ask which they approach. “That version… holds.”"
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_echo"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "The party encounters incompatible but coherent versions and must decide which they engage.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-3"
    ]
  },
  {
    "id": "scene_ashroot_echo",
    "title": "Echo Self — The Selection",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-4",
    "type": "investigation",
    "priority": "high",
    "trigger": "When threads converge at the Root Breach.",
    "summary": "The party confronts previously overwritten versions of themselves.",
    "playerFacing": "“You made it… we did too… once.”",
    "gmTruth": "Final choice should be drawn from actual table decisions; mechanics pending balancing.",
    "involvedLocations": [
      "location_ashroot_root_breach"
    ],
    "involvedActors": [],
    "involvedFactions": [],
    "clues": [
      "Echo Self is a convergence of party-versions, not an evil copy."
    ],
    "outcomes": [
      "Use 3–5 established version threads as arena effects. Final: “So this is the one you chose… again.”"
    ],
    "forwardPath": {
      "upNext": [
        "scene_ashroot_eldri"
      ],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "The party confronts previously overwritten versions of themselves.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-4"
    ]
  },
  {
    "id": "scene_ashroot_eldri",
    "title": "Eldri — The Unseen Witness",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "session": "session-4",
    "type": "investigation",
    "priority": "high",
    "trigger": "After Echo Self resolution.",
    "summary": "Reveals the same mismatch affects Valkyrie guidance, bridging Act 4.",
    "playerFacing": "A familiar voice: “…there you are.”",
    "gmTruth": "Do not frame as a random new character or answer everything.",
    "involvedLocations": [
      "location_ashroot_root_breach"
    ],
    "involvedActors": [],
    "involvedFactions": [],
    "clues": [
      "Eldri was present but not mutually perceptible."
    ],
    "outcomes": [
      "“I’ve been here the whole time. You just… couldn’t see me.”"
    ],
    "forwardPath": {
      "upNext": [],
      "branches": [],
      "scriptedMoments": []
    },
    "pressure": "Reveals the same mismatch affects Valkyrie guidance, bridging Act 4.",
    "runNote": "Confirm players’ observations. Do not reveal the iteration system prematurely.",
    "tags": [
      "ashroot",
      "session-4"
    ]
  }
];
