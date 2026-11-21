# Competitive bidding engine — V1 foundation

Status: first executable foundation, not a complete competitive system.

## Architecture boundary
- Common hand metrics are in `src/core/hand.js`.
- Direct competitive actions after an opponent's 1-suit opening are evaluated in `src/competitive/directOvercalls.js`.
- OSTÖRD is not imported, modified, or called.
- This evaluator returns candidates, not a single selected bid. Selection priorities are deliberately deferred until the exact rules are fully validated.

## Activated candidate rules
1. Natural 1-level overcall: 10–16 HP and 5+ cards.
2. Natural non-jump 2-level overcall: 10–16 HP and normally 6+ cards, only the currently identified legal non-jump cases.
3. Jump overcall: 6–10 HP and 6+ cards, legal target level checked.
4. Natural 1NT overcall: 15–17 HP, balanced, and an explicit stopper flag in opponent's opening suit. If stopper is not supplied, candidate is marked MANUAL_REVIEW.
5. Standard distributional takeout double: 12+ HP, at least 3 cards in each unbid suit, and normally 0–2 in opener's suit.
6. Strong takeout-double alternative: 17+ HP regardless of shape; balanced 17 is MANUAL_REVIEW because source says 18+ if balanced.
7. Source-defined two-suited cue action and 2NT action detected only as MANUAL_REVIEW; not executable until exact meaning, strength and shape are approved.

## Important non-activation
- No candidate selection or competitive auction continuation.
- No double interpretation beyond direct takeout double.
- No responsive/penalty/lead-directing/Lightner/balancing double.
- No unusual 4NT action. Project rule says 4NT is always ace/key-card ask.
- No Splinter in V1.
- No automatic suit rotation.
- Stopper definitions are not guessed.

## Test
Run `npm test` with Node 20+.
