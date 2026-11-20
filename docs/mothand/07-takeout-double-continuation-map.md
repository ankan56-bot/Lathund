# Takeout double continuations — exact sequence map

Status: **SOURCE EXPANSION / NOT EXECUTABLE**. Source examples are mapped to their exact contexts. No engine behavior is activated.

Source: Lathund – Nya Bridgeskolan, chapter 9, printed pages 44–47. Extracted from `rules/mothand/source/responses_after_takeout_double.md`.

## 1. Advancer's response to partner's takeout double
Exact source example: `1♦ – X – Pass – ?`

| Call | Source meaning | Review |
|---|---|---|
| Pass | Only with strong hand and 5+ diamonds | unusual pass; needs fixture |
| 1♥/1♠ | 4+ suit, 0–9 HP | source |
| 1NT | 6–10 HP, diamond stopper | source |
| 2♣ | 4+ clubs, 0–9 HP | source |
| 2♦ | 10+ HP, forcing cue-bid | sequence validation |
| 2♥/2♠ | 5+ suit, 6–10 STP | source |
| 2NT | diamond stopper, 11–12 HP | source |
| 3♣ | 5+ clubs, 10–12 STP | source |
| 3♥/3♠ | 5+ suit, 11–12 STP | source |
| 3NT | diamond stopper, 13–16 HP | source |
| 4♥/4♠ | 5+ suit, 13–16 STP | source |

The source says a lowest-level suit response shows no strength. This phrase is ambiguous relative to its stated 0–9 HP/STP ranges and must be preserved as source wording, not interpreted as a new threshold.

## 2. Opener's partner acts after takeout double
Exact source example: `1♦ – X – 1♥ – ?`

| Call | Source meaning |
|---|---|
| Pass | allowed |
| 1♠ | 4-card suit, 6–10 HP |
| 1NT | diamond stopper, 6–10 HP |
| 2♣ | 5+ clubs, 6–10 STP |
| 2♠ | 5+ spades, 6–10 STP |
| 3♣ | 5+ clubs, 10–12 STP |
| 3♠ | 5+ spades, 11–12 STP |

Source warns that the example/table may omit suit or level variants. No rotations are generated from this table.

## 3. Doubler's rebid after weak response
Exact source example: `1♦ – X – Pass – 1♥ – Pass – ?`

| Call | Source meaning |
|---|---|
| Pass | 12–16 HP/STP |
| 1♠ | 5+ spades, 17+ HP |
| 1NT | balanced, diamond stopper, 18–20 HP |
| 2♣ | 5+ clubs, 17+ HP |
| 2♥ | 4+ heart support, 17–19 STP |
| 2NT | balanced, diamond stopper, 21–23 HP |
| 3♥ | 4+ support, 20–21 STP |
| 4♥ | 4+ support, 22+ STP |

## 4. Repeated takeout double
Source statement: a second double by the original doubler shows 17+ HP when partner has not shown strength. Partner needs enough strength to continue; a raise may be made with less than 17 STP in context.

**Not expanded into suit variants** until exact sequences are checked.

## 5. Cue-bid by advancer
Exact source example: `1♦ – X – Pass – 2♦ – Pass – ?`

- 2♥: 4-card heart suit.
- 2♠: 4-card spade suit, denies hearts.
- 2NT: no major, diamond stopper, 12–14 HP.
- 3♣: 4-card club suit, no major.

Source describes the cue-bid as generally forcing and at least 10 HP, asking doubler to describe further.

## 6. Negative / exclusion tests to create
- Pass must not be generated without the source's strong + 5-card opener-suit condition in section 1.
- 1♥/1♠ must not be generated with fewer than 4 cards in section 1.
- 2♥/2♠ jump responses must not be generated with fewer than 5 cards.
- NT responses/rebids must not be generated without the specified stopper.
- Doubler's weak-response rebids must respect the distinct 17+, 18–20, 21–23 and support/STP bands.
- Cue-bids must be forcing only in the exact contexts documented.
- No automatic suit rotation or omitted variant inference.
- These are catalog targets, not validated engine tests.

## 7. Project conflicts / guardrails
- Source unusual 4NT meanings are not activated; project rule: 4NT always asks for aces/key cards.
- Splinter remains disabled in V1.
- OSTÖRD stays untouched.
