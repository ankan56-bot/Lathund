# Responsive double after opponents raise partner's takeout double

Source: Lathund – Nya Bridgeskolan, chapter 9, printed page 48. Extracted in `rules/mothand/source/special_doubles.json`.

## Exact source context
`1♦ – X – 2♦ – ?`

The source describes a responsive double when opponents have found a fit. It is a form of takeout asking partner to describe further.

| Action | Source meaning | Requirements | Status |
|---|---|---|---|
| Pass | Allowed | No exact hand threshold given | manual_review |
| X | Responsive double, partner chooses a suit | 6+ HP | manual_review |
| 2♥ / 2♠ | Natural | 5+ cards, 6–10 STP | manual_review |
| 3♣ | Natural | 5+ clubs, 8–11 STP | manual_review |
| 3♥ / 3♠ | Natural | 5+ cards, 11–12 STP | manual_review |
| 4♥ / 4♠ | Natural | 5+ cards, 13–16 STP | manual_review |

## Limitations retained
- This exact context only; do not apply responsive-double semantics to every double.
- No threshold is invented for Pass.
- The source response bands overlap at 11; priority/hand-quality resolution is not specified, so candidate priority remains manual.
- The source table's omitted suit/level actions are not assumed to be impossible or assigned meanings.
- No activation in the engine yet; this is a source catalog and validation fixture.
- 4NT remains ace/key-card ask under the project decision.
