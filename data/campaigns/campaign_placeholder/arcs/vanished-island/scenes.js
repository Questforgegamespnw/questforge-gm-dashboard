export const scenes = [
  {
    "id": "scene_missing_ships_investigation",
    "title": "The Missing Ships",
    "label": "Missing Ships Investigation",
    "type": "investigation",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "status": "completed",
    "summary": "The party accepted a harbor investigation concerning multiple ships that vanished after leaving port.",
    "outcome": "The party secured a vessel and convinced sailors searching for missing crewmates to join the expedition.",
    "relatedLocations": [
      "location_harbor"
    ],
    "relatedThreads": [
      "thread_missing_ships"
    ]
  },
  {
    "id": "scene_impossible_island",
    "title": "The Impossible Island",
    "label": "Impossible Island",
    "type": "discovery",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "status": "completed",
    "summary": "The party discovered that an island remained fixed at the same angle from the ship regardless of course changes.",
    "outcome": "Recognizing magical interference, the expedition deliberately sailed toward the island.",
    "relatedLocations": [
      "location_open_water"
    ],
    "relatedThreads": [
      "thread_missing_ships",
      "thread_island_distortion"
    ]
  },
  {
    "id": "scene_cardinal_complex_discovery",
    "title": "The Four Pyramids",
    "label": "Cardinal Complex Discovery",
    "type": "exploration",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "status": "interrupted",
    "summary": "The party discovered four cardinal pyramids surrounding a dry central fountain before a flare from the ship interrupted the investigation.",
    "relatedLocations": [
      "location_cardinal_complex"
    ],
    "relatedThreads": [
      "thread_cardinal_complex",
      "thread_island_distortion"
    ]
  },
  {
    "id": "scene_race_to_the_ship",
    "title": "Race to the Ship",
    "label": "Race to the Ship",
    "type": "crisis",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "status": "completed",
    "opening": "Another flash burns above the distant treeline—the fading light of the ship's signal flare. Whatever is happening at the shore is happening now.",
    "summary": "The party races from the ceremonial clearing through the jungle after seeing a flare launched from their ship.",
    "pressure": "Time is passing differently between the island interior and the surrounding water.",
    "objectives": [
      "Reach the shoreline",
      "Assess the condition of the ship and crew",
      "Repel or negotiate with the merfolk",
      "Prevent the expedition vessel from being lost"
    ],
    "gmBeats": [
      "Show signs that the return journey feels longer or shorter than expected.",
      "Let the sounds of conflict become audible before the ship becomes visible.",
      "Reveal that the ship is under merfolk attack.",
      "Indicate that the sailors may have experienced more time than the party did."
    ],
    "relatedLocations": [
      "location_cardinal_complex",
      "location_jungle",
      "location_island_shore"
    ],
    "relatedFactions": [
      "faction_expedition_sailors",
      "faction_merfolk"
    ],
    "relatedThreads": [
      "thread_ship_under_attack",
      "thread_time_dilation"
    ]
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
    "opening": "Marris calls a headcount over the damaged deck. One berth is empty; the attackers withdrew with a living sailor.",
    "pressure": "Crew exhaustion and uncertain seaworthiness compete with pursuit.",
    "objectives": [
      "Find the captive sailor",
      "Stabilize the ship",
      "Trace the attackers’ retreat"
    ],
    "gmBeats": [
      "Let Marris organize repairs while the party chooses pursuit",
      "Show retrieval equipment or a returning current as independent leads",
      "A delay changes custody, not automatic death",
      "Keep a crew member aboard if the party wants a surface anchor"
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
    "opening": "Foam spirals against the tide; a floating branch disappears whole between carved stones.",
    "pressure": "The crew fears the outer turbulence; a returning patrol may demonstrate the route.",
    "objectives": [
      "Recognize its repeating rhythm",
      "Choose a safe approach",
      "Enter or seek an alternate route"
    ],
    "gmBeats": [
      "Reveal artificial rhythm without a mandatory check",
      "Checks improve approach or protect equipment",
      "Allow swimming, boat, tether or following patrol",
      "Arrival is in air-filled bay, not open abyss"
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
    "opening": "A proud Grukk presents the restrained sailor while Ilyr gestures urgently for him to put the man down.",
    "pressure": "Ilyr must de-escalate before frightened visitors or guards react.",
    "objectives": [
      "Recover the sailor",
      "Meet Ilyr Venn and Grukk",
      "Obtain water-breathing aid"
    ],
    "gmBeats": [
      "Use Put Him Down and Breathing Gift moments",
      "Release restraints and offer care immediately",
      "Grukk is proud, not secretly malicious",
      "Ilyr offers return transit and registry access; violence may bring security"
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
    "opening": "An attendant finishes treating bruised wrists. Another surface visitor looks up when the expedition is mentioned.",
    "pressure": "Earlier guests were transferred and never returned.",
    "objectives": [
      "Confirm the sailor’s condition",
      "Learn visitor procedures",
      "Ask about other captives"
    ],
    "gmBeats": [
      "Allow reunion without another gate",
      "Survivor recalls companions taken under official orders",
      "Attendant confirms transfers and directs party to registry",
      "Party may leave, protect witnesses or investigate"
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
    "opening": "A clerk lays a cargo receipt beside a register with no matching arrival.",
    "pressure": "Someone may notice the search and move the remaining evidence.",
    "objectives": [
      "Compare manifests",
      "Find witnesses",
      "Identify suspicious transfers"
    ],
    "gmBeats": [
      "Compare independent receipts and transfer orders",
      "Reveal missing destination confirmation",
      "Offer copies through clerk or Ilyr",
      "Lead to repository or visitors quarters even if one record is lost"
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
    "opening": "Thaless asks about farms and ports; Varesh asks whether any citizen should be forced to abandon the deep.",
    "pressure": "Public testimony can shift opinion and expose witnesses.",
    "objectives": [
      "Hear restoration arguments",
      "Challenge suppression",
      "Choose whether to testify"
    ],
    "gmBeats": [
      "Give both positions credible arguments",
      "Let party decline testimony or propose coexistence",
      "Distinguish proof of land from proof ascent is safe",
      "Thaless can show ancient restoration reliefs"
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
    "opening": "A sealed crate bearing a surface ship mark is being hoisted toward a disposal gate.",
    "pressure": "Sereth wants the evidence gone before it can be copied.",
    "objectives": [
      "Intercept transfer",
      "Protect witnesses",
      "Choose stealth, diplomacy or combat"
    ],
    "gmBeats": [
      "Allow questioning, copying, interception or following courier",
      "Workers obey apparently valid orders",
      "If exposed, operative may release guardian to cover escape",
      "Preserve alternate witness or receipt if cargo is lost"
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
    "opening": "An ancient relief shows four towers around a fountain, a city descending, and a final panel showing its return.",
    "pressure": "Thaless wants restoration; others fear the political consequences.",
    "objectives": [
      "Learn each pyramid’s role",
      "Understand that restoration is not authorization"
    ],
    "gmBeats": [
      "Ask whether the towers still stand",
      "Explain four distinct functions and dry fountain",
      "Restoration enables ascent but does not authorize it",
      "Offer future expedition, not mandatory commitment today"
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
