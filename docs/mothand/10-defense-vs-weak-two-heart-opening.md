# Defense against a weak 2♥ opening — exact source sequence

Source: Lathund – Nya Bridgeskolan, chapter 9, printed pages 42–43. Extracted source is in `rules/mothand/source/defense_vs_preempts.json`.

## Scope
This pass covers **only opponents' exact opening 2♥**. It is a source-derived candidate map, not activated bidding logic. “Weak 2” opening definition and the source's approximate ranges remain unresolved; no automatic calls are emitted.

| Action | Source meaning | Requirements | Status |
|---|---|---|---|
| X | Takeout double | Source: approx. 12–16 HP with distribution, or 17+ HP | manual_review; strong branch shape is broad |
| 2♠ | Natural | 5+ spades, 12–16 HP | manual_review until weak-2 opening definition is validated |
| 2NT | Natural | Balanced, heart stopper, 15–17 (18) HP | manual_review; 18 is approximate upper variant |
| 3♣ | Natural | 5+ clubs, 12–16 HP | manual_review |
| 3♦ | Natural | 5+ diamonds, 12–16 HP | manual_review |
| 3♥ | Two-suited cue | 5–5 in spades plus clubs or diamonds, 12+ HP | manual_review; exact suit choice/auction legality must be validated |
| 3♠ | Strong jump | Good 6+ spades, approx. 15–17 HP | manual_review |

## Guardrails
- Do not rotate this table automatically to weak 2♠/2♦/2♣.
- Approximate source bands remain approximate.
- No action is executable until the exact opening definition, legality, hand quality and priority among overlapping calls are established.
- The 4NT project rule remains an ace/key-card ask; no natural 4NT convention is imported.
- OSTÖRD is unchanged.

## Next validation
Add hand fixtures for each action and negative boundary cases. Confirm the project's definition of weak/preemptive opening and exact quality criteria from source before activation.
