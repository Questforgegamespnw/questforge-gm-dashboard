export const factions = [

    {
        id: "faction_harbor_authority",
        title: "Harbor Authority",
        label: "Harbor Authority",
        type: "civic",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        summary:
            "Harbormasters and officials responsible for maintaining shipping activity and investigating the disappearances.",

        goals: [
            "Restore safe shipping routes",
            "Prevent further economic disruption",
            "Learn what happened to the missing ships",
        ],

        status: "offscreen",
    },

    {
        id: "faction_commercial_company",
        title: "Harbor Company",
        label: "Harbor Company",
        type: "commercial",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        summary:
            "The larger commercial organization suffering losses because of the missing ships.",

        goals: [
            "Recover vessels and cargo",
            "Resume normal trade",
            "Limit further financial damage",
        ],

        status: "offscreen",

        gmNotes: [
            "The company's official name and deeper motives remain undefined.",
        ],
    },

    {
        id: "faction_expedition_sailors",
        title: "The Expedition Sailors",
        label: "Expedition Sailors",
        type: "allied-crew",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        summary:
            "Sailors who joined the party because members of their previous crew disappeared during another voyage.",

        goals: [
            "Find their missing crewmates",
            "Keep the expedition vessel afloat",
            "Survive the island and return home",
        ],

        status: "endangered",

        gmNotes: [
            "Individual sailor names and personalities can be added once recovered from notes or established during play.",
        ],
    },

    {
        id: "faction_merfolk",
        title: "Sahuagin Retrieval Crews",
        label: "Merfolk / Sahuagin",
        type: "island-inhabitants",
        modeId: "campaign_placeholder",
        campaignId: "campaign_placeholder",
        arcId: "vanished_island",

        summary:
            "Sahuagin retrieval crews serving the Deep Ones; competent navigators and fighters, but dangerously literal in their efforts to retrieve surface witnesses.",

        goals: [
            "Retrieve living evidence of surface civilization",
            "Serve the Deep Ones loyally",
        ],

        status: "active",

        gmNotes: [
            "Do not assume the merfolk are inherently malicious.",
            "Their motives, relationship to the island, and involvement in the missing ships remain unanswered.",
            "They may be guardians, victims, opportunists, or agents of another force.",
        ],
    },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "faction_restorationists",
    "title": "The Restorationists",
    "label": "The Restorationists",
    "type": "political",
    "summary": "Gather proof of surviving surface civilization and restore the option of ascent.",
    "goals": [
      "Gather proof of surviving surface civilization and restore the option of ascent."
    ],
    "status": "active",
    "gmNotes": [
      "Not every supporter approves of illegal operations."
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "faction_continuance",
    "title": "The Continuance",
    "label": "The Continuance",
    "type": "political",
    "summary": "Preserve deep civilization and resist any forced return.",
    "goals": [
      "Preserve deep civilization and resist any forced return."
    ],
    "status": "active",
    "gmNotes": [
      "Not every supporter approves of illegal operations."
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "faction_suppression_cell",
    "title": "The Suppression Cell",
    "label": "The Suppression Cell",
    "type": "political",
    "summary": "Secretly destroy evidence and intimidate witnesses to forestall political upheaval.",
    "goals": [
      "Secretly destroy evidence and intimidate witnesses to forestall political upheaval."
    ],
    "status": "active",
    "gmNotes": [
      "Not every supporter approves of illegal operations."
    ]
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "faction_open_current",
    "title": "The Open Current",
    "label": "The Open Current",
    "type": "political",
    "summary": "Support voluntary contact and a future linking surface and deep.",
    "goals": [
      "Support voluntary contact and a future linking surface and deep."
    ],
    "status": "active",
    "gmNotes": [
      "Not every supporter approves of illegal operations."
    ]
  }
];
