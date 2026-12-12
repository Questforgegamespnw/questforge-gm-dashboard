export const ambientCast = [
  {
    "id": "ambient_ashroot_town_square",
    "title": "Veilmark Townsfolk",
    "type": "ambient-cast",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "locationIds": [
      "location_ashroot_veilmark",
      "location_ashroot_town_square"
    ],
    "summary": "Ordinary townspeople first; small contradictions can attach to recurring voices.",
    "names": [
      "Rinna",
      "Orek",
      "Bess",
      "Halden",
      "Miri"
    ],
    "voices": [
      "Friendly vendor absorbed in her work.",
      "Older resident who has known these streets for years.",
      "A distracted courier with a clear destination."
    ],
    "hookLines": [
      "Fresh bread; still warm.",
      "You look like you need directions.",
      "I swear we had this conversation yesterday.",
      "No, she opened the stall this morning. I helped."
    ],
    "interactionSeeds": [
      "A baker remembers the same order without the player having placed one.",
      "Two passersby politely disagree on a street name.",
      "A courier thanks a PC for advice no one remembers giving."
    ],
    "relatedActors": [
      "actor_ashroot_serah",
      "actor_ashroot_roth"
    ],
    "relatedThreads": [
      "thread_ashroot_prior_visit"
    ],
    "tags": [
      "ashroot",
      "ambient",
      "ordinary-town"
    ],
    "gmNotes": "Start with mundane exchanges. Use only one discrepancy at a time in Session 1."
  },
  {
    "id": "ambient_ashroot_silver_quiet_patrons",
    "title": "Silver Quiet Regulars",
    "type": "ambient-cast",
    "modeId": "valhalla",
    "campaignId": "valhalla",
    "arcId": "arc_ashroot",
    "status": "available",
    "locationIds": [
      "location_ashroot_silver_quiet"
    ],
    "summary": "Warm inn atmosphere with witnesses who can corroborate previously valid visits.",
    "names": [
      "Dera",
      "Kell",
      "Orsi",
      "Venn"
    ],
    "voices": [
      "Comfortably familiar; no sense of malice.",
      "Tired traveler grateful for a hearth.",
      "Local who notices when newcomers change their routine."
    ],
    "hookLines": [
      "Your usual spot is free.",
      "Is that the stew you ordered before?",
      "No, you left earlier, I remember your boots.",
      "Did Mara give you the keys already?"
    ],
    "interactionSeeds": [
      "One regular casually moves to make room at a table the party supposedly prefers.",
      "Someone recalls a conversation the party never had and quotes a familiar expression.",
      "A patron is certain a PC used the same room last night."
    ],
    "relatedActors": [
      "actor_ashroot_mara"
    ],
    "relatedThreads": [
      "thread_ashroot_prior_visit"
    ],
    "tags": [
      "ashroot",
      "ambient",
      "silver-quiet"
    ],
    "gmNotes": "Not fake people. Their memories can reflect a genuine prior version."
  }
];
