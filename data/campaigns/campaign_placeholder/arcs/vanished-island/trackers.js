export const trackers = [
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "tracker_surface_evidence",
    "name": "Surface Evidence Secured",
    "label": "Proof available to the public",
    "type": "clock",
    "status": "active",
    "min": 0,
    "value": 0,
    "max": 4,
    "summary": "Advance when independent testimony, manifests or artifacts are preserved and made available.",
    "effects": [
      "0: Rumors only; seek a witness",
      "1: Witness or artifact protected; seek independent corroboration",
      "2: Receipt and testimony agree; obtain copies",
      "3: Multiple independent records align; public hearing becomes viable",
      "4: Surface survival undeniable; debate shifts to what to do"
    ],
    "gmNotes": "Do not advance merely for investigating a clue; secure or publish proof."
  },
  {
    "modeId": "campaign_placeholder",
    "campaignId": "campaign_placeholder",
    "arcId": "vanished_island",
    "id": "tracker_suppression",
    "name": "Suppression Operation",
    "label": "Concealment escalation",
    "type": "threat",
    "status": "active",
    "min": 0,
    "value": 0,
    "max": 4,
    "summary": "Advance for delays or actions that expose the party to covert operatives.",
    "effects": [
      "0: Quiet concealment; routine orders",
      "1: Courier moves cargo; intercept or follow",
      "2: Custody order targets witness; protect or challenge",
      "3: Records destroyed; use independent receipts and testimony",
      "4: Open confrontation; expose orders or seek civic protection"
    ],
    "gmNotes": "Independent of evidence progress; avoid arbitrary time advancement."
  }
];
