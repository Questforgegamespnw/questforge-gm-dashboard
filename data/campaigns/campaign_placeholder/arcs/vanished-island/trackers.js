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
      "0: Rumors only",
      "1: Witness or artifact secured",
      "2: Independent corroboration",
      "3: Multiple records align",
      "4: Surface survival undeniable"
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
      "0: Quiet concealment",
      "1: Evidence moved",
      "2: Witnesses pressured",
      "3: Records destroyed",
      "4: Open crackdown"
    ],
    "gmNotes": "Independent of evidence progress; avoid arbitrary time advancement."
  }
];
