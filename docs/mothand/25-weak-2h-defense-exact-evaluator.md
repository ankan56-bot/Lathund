# Defense after the exact weak 2♥ opening

Status: **manual-review candidate catalog; no automatic bid selection**.

Source: Lathund – Nya Bridgeskolan, chapter 9, printed pages 42–43, exact table against a weak 2♥ opening in `rules/mothand/source/defense_vs_preempts.json`.

## Exact source table

| Call | Source meaning | Engine status |
|---|---|---|
| X | Takeout double, approx. 12–16 HP or 17+ HP | Manual |
| 2♠ | 5+ spades, 12–16 HP | Manual |
| 2NT | Balanced, heart stopper, 15–17 (18) HP | Manual; 18 remains approximate |
| 3♣ / 3♦ | 5+ suit, 12–16 HP | Manual |
| 3♥ | 5–5 in spades plus clubs or diamonds, 12+ HP | Manual |
| 3♠ | Good 6+ spades, approx. 15–17 HP | Manual; good-suit criterion not independently verified in this source table |

## Generic weak-opening categories kept separate

- Suit overcall: 12–16 HP, 5+ cards.
- Takeout double: approx. 12–16 HP with 3+ cards in each unbid suit and 0–2 in the opponents' suit, or 17+ HP any shape.
- 2NT: balanced, 15–17 (18) HP, stopper in opponents' suit.
- Jump in a major: good 6+ card suit, approx. 15–17 HP.
- Cue-bid: at least 5–5 in the highest and lower unbid suits.

The exact 2♥ table is the only weak-two suit table activated as a manual catalog. No rotation to 2♦ or 2♠ is performed.

## Implementation guardrails

- Every branch is marked `manual_review`; the evaluator does not select a call.
- The 12–16 HP takeout-double candidate also preserves the generic distribution conditions; 17+ remains a separate branch.
- The 2NT branch requires balanced shape and an explicit heart-stopper input; unknown stopper remains manual.
- The 3♠ branch preserves the source's qualitative “good suit” condition as an unresolved requirement rather than inventing a suit-quality formula.
- 3NT is not in this exact table and is not generated.
- 4NT remains the project's ace/key-card ask and is not inferred as natural.
- Direct one-level overcall candidates are not used after a 2-level opening.
