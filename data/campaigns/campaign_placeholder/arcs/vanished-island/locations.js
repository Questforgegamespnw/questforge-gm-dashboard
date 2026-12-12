export const locations = [
  {
    "id": "location_harbor",
    "title": "The Harbor",
    "label": "The Harbor",
    "type": "settlement",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "establishingShot": "Crowded piers and increasingly empty berths reveal the growing cost of ships that leave harbor and never return.",
    "vibe": "Commercial pressure, anxious sailors, and unanswered disappearances.",
    "sensory": [
      "Tarred rope and saltwater",
      "Dock bells and shouted manifests",
      "Noticeably empty berths",
      "Conversations stopping when missing ships are mentioned"
    ],
    "function": "The investigation's starting point and the center of the economic pressure caused by the disappearances.",
    "pressure": "Each missing vessel increases financial losses, public fear, and pressure on the harbor authority.",
    "opportunities": [
      "Question harbor officials",
      "Compare the routes of missing ships",
      "Speak with surviving sailors and grieving families",
      "Acquire another vessel or expedition supplies"
    ],
    "dangers": [
      "Commercial interests may conceal embarrassing information",
      "Rumors may produce false leads",
      "Additional ships may disappear"
    ],
    "connectedPlaces": [
      "location_open_water"
    ],
    "factionsPresent": [
      "faction_harbor_authority",
      "faction_commercial_company"
    ],
    "tags": [
      "harbor",
      "investigation",
      "commerce",
      "missing-ships"
    ],
    "gmNotes": [
      "The exact harbor name and company name remain undefined.",
      "Expand only when the party returns or communicates with the harbor."
    ]
  },
  {
    "id": "location_open_water",
    "title": "The Distorted Waters",
    "label": "Distorted Waters",
    "type": "wilderness",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "establishingShot": "Open water stretches in every direction, but a distant jungle island remains fixed at the same angle from the ship's bow.",
    "vibe": "Open, exposed, and subtly impossible.",
    "sensory": [
      "Wind pulling against the sails",
      "The repetitive creak of the hull",
      "An island that refuses to shift on the horizon",
      "A growing sense that ordinary navigation no longer applies"
    ],
    "function": "The magical boundary surrounding the island and the point where normal navigation begins to fail.",
    "pressure": "Ships caught within the island's influence may be redirected, delayed, or prevented from returning.",
    "opportunities": [
      "Test the island's relationship to heading and distance",
      "Compare magical and mundane navigation",
      "Search for wreckage or other trapped vessels"
    ],
    "dangers": [
      "Temporal distortion",
      "Merfolk activity",
      "Becoming unable to relocate the harbor",
      "Other missing ships may still be trapped nearby"
    ],
    "connectedPlaces": [
      "location_harbor",
      "location_island_shore"
    ],
    "tags": [
      "ocean",
      "navigation",
      "magic",
      "time-distortion"
    ]
  },
  {
    "id": "location_island_shore",
    "title": "The Island Shore",
    "label": "Island Shore",
    "type": "wilderness",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "establishingShot": "Dense jungle rises behind a narrow shoreline while the expedition ship rests at anchor beyond the shallows.",
    "vibe": "Temporary safety at the edge of something deeply unfamiliar.",
    "sensory": [
      "Heavy humidity",
      "Bright tropical foliage",
      "Insects and distant animal calls",
      "The expedition ship visible beyond the surf"
    ],
    "function": "The transition between the distorted waters and the island interior.",
    "pressure": "The anchored ship is the party's only established route back to the outside world.",
    "opportunities": [
      "Defend or recover the ship",
      "Capture or question a merfolk attacker",
      "Discover how much time has passed offshore",
      "Examine the shallows for evidence of other vessels"
    ],
    "dangers": [
      "Merfolk assault",
      "Loss of the ship",
      "Crew casualties",
      "Separation from the mainland"
    ],
    "connectedPlaces": [
      "location_open_water",
      "location_jungle"
    ],
    "factionsPresent": [
      "faction_expedition_sailors",
      "faction_merfolk"
    ],
    "tags": [
      "shore",
      "ship",
      "merfolk",
      "current-crisis"
    ]
  },
  {
    "id": "location_jungle",
    "title": "The Island Jungle",
    "label": "Island Jungle",
    "type": "wilderness",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "establishingShot": "Thick tropical growth closes around every trail, concealing both the shoreline and the ancient structures deeper inland.",
    "vibe": "Beautiful, overgrown, and difficult to measure.",
    "sensory": [
      "Wet leaves brushing against armor",
      "Dense heat beneath the canopy",
      "Bird and insect calls with unfamiliar rhythms",
      "Stonework appearing beneath roots and moss"
    ],
    "function": "Exploration space connecting the shoreline to the ceremonial complex.",
    "pressure": "Travel through the jungle may consume far more outside time than the party perceives.",
    "opportunities": [
      "Find signs left by earlier expeditions",
      "Discover additional ruins",
      "Track merfolk or other island inhabitants",
      "Notice evidence of temporal inconsistency"
    ],
    "dangers": [
      "Becoming lost",
      "Temporal displacement",
      "Unknown jungle creatures",
      "Ancient magical defenses"
    ],
    "connectedPlaces": [
      "location_island_shore",
      "location_cardinal_complex"
    ],
    "tags": [
      "jungle",
      "exploration",
      "ruins",
      "time-distortion"
    ]
  },
  {
    "id": "location_cardinal_complex",
    "title": "The Cardinal Complex",
    "label": "Cardinal Complex",
    "type": "ruin",
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "establishingShot": "Four stepped stone pyramids stand at the cardinal edges of a broad clearing. At their center rests a dry and ornately carved fountain.",
    "vibe": "Deliberate symmetry swallowed by centuries of jungle.",
    "sensory": [
      "Sunlight breaking through the canopy",
      "Weathered carvings across dark stone",
      "Four structures arranged with exacting precision",
      "A dry fountain basin at the center of the clearing"
    ],
    "function": "The island's central magical or ceremonial mechanism.",
    "pressure": "The complex may control the island's concealment, temporal distortion, or both.",
    "opportunities": [
      "Investigate each cardinal pyramid",
      "Interpret the fountain's carvings",
      "Restore water or magical energy to the fountain",
      "Determine whether the structures operate together"
    ],
    "dangers": [
      "Activating the system incorrectly",
      "Worsening the temporal distortion",
      "Drawing the attention of the island's inhabitants",
      "Becoming trapped during a larger time shift"
    ],
    "connectedPlaces": [
      "location_jungle"
    ],
    "tags": [
      "pyramids",
      "fountain",
      "ancient-magic",
      "cardinal-directions",
      "central-mystery"
    ],
    "gmNotes": [
      "The exact culture, creators, and purpose of the complex remain intentionally undefined.",
      "The pyramids are currently described as Mayan-inspired rather than literally Mayan."
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_portal_approach",
    "title": "The Current That Swallows",
    "label": "The Current That Swallows",
    "type": "site",
    "establishingShot": "The sea folds inward beyond a rocky cove; branches circle and vanish intact. Carved stone flashes beneath the foam.",
    "vibe": "Intimidating natural spectacle hiding engineered transit.",
    "sensory": [
      "Rhythmic surges",
      "Low resonant hum",
      "Geometric lights beneath waves"
    ],
    "function": "Surface terminal of a two-way transit network; the whirlpool is its visible effect.",
    "pressure": "The damaged ship cannot safely approach the outer turbulence; retrieval patrols may return.",
    "opportunities": [
      "Watch debris vanish intact",
      "Match carvings to the cardinal complex",
      "Follow a returning patrol",
      "Use a tether or small boat to approach"
    ],
    "dangers": [
      "Outer turbulence",
      "Separation from equipment",
      "Optional territorial predator"
    ],
    "connectedPlaces": [
      "location_island_shore",
      "location_receiving_bay"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "The portal itself transports safely; do not impose drowning merely for entering."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_receiving_bay",
    "title": "Receiving Bay Seven",
    "label": "Receiving Bay Seven",
    "type": "site",
    "establishingShot": "Water erupts from a circular pool and drains into floor channels. Dry loading platforms face translucent barriers overlooking a living city.",
    "vibe": "Busy municipal terminal suffering a diplomatic mishap.",
    "sensory": [
      "Wet stone",
      "Shouted delivery confirmations",
      "Muffled city activity"
    ],
    "function": "Processes arrivals, cargo and visitors before they enter submerged districts.",
    "pressure": "Grukk has delivered an unwilling sailor; Ilyr must undo the harm.",
    "opportunities": [
      "Recover sailor",
      "Ask Grukk about earlier retrievals",
      "Obtain breathing provisions",
      "Arrange return passage",
      "Inspect arrival receipts"
    ],
    "dangers": [
      "Misunderstanding escalating to violence",
      "Leaving dry bay without breathing aid",
      "Public arrival attracting suppression attention"
    ],
    "connectedPlaces": [
      "location_portal_approach",
      "location_visitors_quarters",
      "location_registry_hall"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Ilyr is genuinely apologetic; neither he nor Grukk intends to imprison the party."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_visitors_quarters",
    "title": "Visitors’ Quarters",
    "label": "Visitors’ Quarters",
    "type": "site",
    "establishingShot": "Air-filled rooms overlook the city; awkwardly adapted beds, recovered clothing and unfamiliar food await guests.",
    "vibe": "Earnest hospitality with growing unease.",
    "sensory": [
      "Warm dry air",
      "Mineral-scented linens",
      "Herbal preparations",
      "Water moving beyond windows"
    ],
    "function": "Medical care and temporary accommodation for surface visitors.",
    "pressure": "Attendants worry about guests transferred elsewhere who never returned.",
    "opportunities": [
      "Reunite privately with sailor",
      "Interview earlier survivors",
      "Compare ship names and accounts",
      "Inspect recovered belongings",
      "Ask about transfer orders"
    ],
    "dangers": [
      "Frightened witnesses",
      "Apparently legitimate custody orders",
      "Retaliation against outspoken guests"
    ],
    "connectedPlaces": [
      "location_receiving_bay",
      "location_market_concourse"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Not a prison; staff unknowingly facilitated transfers into suppression custody."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_registry_hall",
    "title": "Ledger of Arrivals",
    "label": "Ledger of Arrivals",
    "type": "site",
    "establishingShot": "Clerks move between illuminated shelves, cargo receipts and visitor registers; a junior clerk repeatedly checks two mismatched entries.",
    "vibe": "Methodical bureaucracy concealing deliberate inconsistencies.",
    "sensory": [
      "Scratching pens",
      "Clicking record markers",
      "Quiet filing disputes"
    ],
    "function": "Maintains transit, cargo, visitor and transfer records.",
    "pressure": "A clerk suspects alterations but fears accusing a superior.",
    "opportunities": [
      "Compare ship names with retrieval receipts",
      "Find transfers without destination confirmation",
      "Copy repeated authorization marks",
      "Ask Ilyr to grant access"
    ],
    "dangers": [
      "Restricted records",
      "Monitored inquiries",
      "Documents removed during investigation"
    ],
    "connectedPlaces": [
      "location_receiving_bay",
      "location_cargo_repository",
      "location_civic_forum"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Independent cargo receipts survive even when official entries are erased."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_market_concourse",
    "title": "Living Concourse",
    "label": "Living Concourse",
    "type": "site",
    "establishingShot": "Citizens drift between balconies and shops in three dimensions; children chase each other past vendors arguing over delivery fees.",
    "vibe": "Extraordinary environment, ordinary lives.",
    "sensory": [
      "Colored bioluminescence",
      "Drifting fabrics",
      "Aquatic produce",
      "Passing currents"
    ],
    "function": "Commercial and social district connecting residential and civic spaces.",
    "pressure": "Rumors of surface visitors spread faster than officials can contain them.",
    "opportunities": [
      "Trade surface curiosities",
      "Hear public opinions",
      "Find citizens who remember earlier rumors",
      "Make independent contacts"
    ],
    "dangers": [
      "Curious crowds",
      "Public identification as witnesses",
      "Spontaneous political arguments"
    ],
    "connectedPlaces": [
      "location_visitors_quarters",
      "location_civic_forum"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Most citizens have everyday concerns unrelated to restoration."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_civic_forum",
    "title": "The Question of the Surface",
    "label": "The Question of the Surface",
    "type": "site",
    "establishingShot": "Concentric seating surrounds a speaking platform beneath reliefs of the Great Drowning and transformation.",
    "vibe": "Passionate civic debate rather than a hostile throne room.",
    "sensory": [
      "Overlapping arguments",
      "Formal declarations",
      "Sudden attentive silence"
    ],
    "function": "Hosts scholarly presentations, announcements and public debate.",
    "pressure": "Thaless seeks testimony; Varesh challenges whether return is safe or desirable.",
    "opportunities": [
      "Present or withhold testimony",
      "Question historical predictions",
      "Explore coexistence",
      "Distinguish opposition from conspiracy"
    ],
    "dangers": [
      "Faction misrepresentation",
      "Witness exposure",
      "Civil unrest if debate escalates"
    ],
    "connectedPlaces": [
      "location_registry_hall",
      "location_market_concourse"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Opposing ascent is not evidence of suppression involvement."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "location_cargo_repository",
    "title": "Confiscated Cargo Repository",
    "label": "Confiscated Cargo Repository",
    "type": "site",
    "establishingShot": "Anchors, broken figureheads and sealed crates fill towering racks; dormant guardians stand near loading gates.",
    "vibe": "Industrial secrecy beneath routine work.",
    "sensory": [
      "Grinding hoists",
      "Creaking timber",
      "Shifting chains",
      "Workers falling silent"
    ],
    "function": "Stores recovered surface material for examination or disposal.",
    "pressure": "A sealed disposal order threatens independent evidence.",
    "opportunities": [
      "Identify ship marks",
      "Recover manifests and charts",
      "Intercept cargo transfer",
      "Follow courier",
      "Question workers"
    ],
    "dangers": [
      "Moving cargo",
      "Suppression agents",
      "Ancient guardian sealing gates"
    ],
    "connectedPlaces": [
      "location_registry_hall"
    ],
    "factionsPresent": [
      "faction_merfolk",
      "faction_restorationists",
      "faction_continuance"
    ],
    "tags": [
      "drowned-kingdom",
      "session-next"
    ],
    "gmNotes": "Most workers are innocent; guardian is optional combat, not a mandatory fight."
  }
];
