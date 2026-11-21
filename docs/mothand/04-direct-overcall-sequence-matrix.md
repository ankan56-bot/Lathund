# Direct MOTHAND sequence matrix — first expansion pass

Source rule families: Lathund chapter 9, printed p. 41 (direct overcall, 1NT overcall, takeout double, two-suited actions); p. 42 (jump overcalls).

This matrix lists legal direct candidate sequences and classifies them by rule family. It does not activate them.

## After opponents open 1♣
| Candidate | Classification | Source rule family |
|---|---|---|
| 1♦ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1♥ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1♠ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1NT | NT overcall | 15–17 HP, balanced, club stopper |
| 2♦ | Jump overcall | 6-card, 6–10 HP |
| 2♥ | Jump overcall | 6-card, 6–10 HP |
| 2♠ | Jump overcall | 6-card, 6–10 HP |
| 2♣ | Cue-bid / two-suited action | Source-defined 5–5 suits; not natural |
| 2NT | Jump 2NT / two-suited action | 5–5 in two lowest unbid suits |
| X | Takeout double | Source conditions |
| Pass | Pass | — |

## After opponents open 1♦
| Candidate | Classification | Source rule family |
|---|---|---|
| 1♥ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1♠ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1NT | NT overcall | 15–17 HP, balanced, diamond stopper |
| 2♣ | Natural non-jump overcall | 10–16 HP, normally 6+ cards |
| 2♥ | Jump overcall | 6-card, 6–10 HP |
| 2♠ | Jump overcall | 6-card, 6–10 HP |
| 2♦ | Cue-bid / two-suited action | Source-defined 5–5 suits; not natural |
| 2NT | Jump 2NT / two-suited action | 5–5 in two lowest unbid suits |
| X | Takeout double | Source conditions |
| Pass | Pass | — |

## After opponents open 1♥
| Candidate | Classification | Source rule family |
|---|---|---|
| 1♠ | Natural one-level overcall | 10–16 HP, 5+ cards |
| 1NT | NT overcall | 15–17 HP, balanced, heart stopper |
| 2♣ | Jump overcall | 6-card, 6–10 HP |
| 2♦ | Jump overcall | 6-card, 6–10 HP |
| 2♠ | Jump overcall | 6-card, 6–10 HP |
| 2♥ | Cue-bid / two-suited action | Source-defined 5–5 suits; not natural |
| 2NT | Jump 2NT / two-suited action | 5–5 in two lowest unbid suits |
| X | Takeout double | Source conditions |
| Pass | Pass | — |

## After opponents open 1♠
| Candidate | Classification | Source rule family |
|---|---|---|
| 1NT | NT overcall | 15–17 HP, balanced, spade stopper |
| 2♣ | Jump overcall | 6-card, 6–10 HP |
| 2♦ | Jump overcall | 6-card, 6–10 HP |
| 2♥ | Jump overcall | 6-card, 6–10 HP |
| 2♠ | Cue-bid / two-suited action | Source-defined 5–5 suits; not natural |
| 2NT | Jump 2NT / two-suited action | 5–5 in two lowest unbid suits |
| X | Takeout double | Source conditions |
| Pass | Pass | — |

## Classification checks
- A natural suit bid at the 1-level is not a jump and uses the 1-level source definition.
- A natural suit bid at the 2-level must be classified as jump or non-jump based on the exact opening and auction; do not use one 2-level range for all cases.
- Cue-bids in the opponents' opening suit are separate conventional two-suited actions.
- 2NT two-suited action is not natural notrump.
- 1NT natural overcall and 2NT two-suited action are distinct.
- Double is takeout only when the exact context meets the source definition.
- Every candidate still requires legal-auction validation and a hand fixture before executable status.

## Masterregelbok v13 cross-check — level classification

The v13 sequence matrix distinguishes simple two-level natural overcalls from jump overcalls by exact auction level. The evaluator was expanded to avoid treating every 2-level suit bid as a jump:

- **Simple 2-level overcall:** normally 6+ cards and 10–16 HP. A possible 5-card/11+ HP alternative remains manual until its length boundary is exact.
- **Jump overcall:** 6–10 HP, with length by level: 6 cards at 2-level, 7 at 3-level, 8 at 4-level.
- For a suit that can be bid naturally at 1-level, its 2-level bid is a jump; for a lower suit whose cheapest natural overcall is 2-level, that 2-level bid is simple.
- All candidates are still unselected proposals; this module does not choose a final call.

Machine-readable fixtures and tests are in `tests/fixtures/mothand/direct_overcalls_v13_levels.json` and `tests/competitive/directOvercallLevelClassification.test.js`. The fixture hand totals are validated against the evaluator.
