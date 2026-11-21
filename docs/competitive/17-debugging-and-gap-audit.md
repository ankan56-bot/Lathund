# Debugging and gap audit — initial pass

This document records defects and gaps found while the work is paused for debugging. It does not introduce bidding rules or activate manual branches.

## Confirmed code defect

### D-001 — Rank-ten aliases could bypass duplicate-card validation
**File:** `src/core/hand.js`

The validator accepts both `10` and `T` as rank ten. Duplicate detection previously compared the raw strings, so a same-suit hand containing both aliases could be accepted as two distinct ranks. This is invalid input and can contaminate hand metrics and downstream evaluation.

**Fix:** duplicate detection now canonicalizes `10` to `T` before comparison, while preserving the accepted input representation.

**Regression tests added:** `tests/core/handRankAlias.test.js`
- Rejects `10` and `T` together in one suit.
- Accepts either alias individually.
- Confirms the aliases do not affect HCP.

**Verification:** Added to the branch; GitHub Actions result not visible yet. Do not mark the fix CI-verified until a run is available.

## Gaps / potential logic defects requiring source or engine design decisions

### G-001 — Candidate generation does not resolve competing calls
Many evaluators can return multiple candidate calls for the same hand. This is intentional in the V1 candidate-only design, but the trainer does not yet have a verified prioritization/selection layer. Examples include:
- `1♠–2♦–Pass–?`: natural 2♥, forcing cue 2♠, 2NT, 3♣, and support/other branches may overlap by strength/shape.
- Balancing `1♥–Pass–Pass–?`: 2-level and 3-level minor/major candidates overlap for 7+ card suits and 12–14 HP.
- Takeout-double advancer: weak natural, cue-bid, invitational and game candidates may overlap where HP/STP are not the same metric.

No priority is invented in this audit. Exact source and selection semantics must be established before activating a decision layer.

### G-002 — Balancing level overlaps
In `balancingAfterOneHeart.js`, 6+ minor at 8–14 HP produces a 2-level call, while 7+ minor at 12–14 HP also produces a 3-level call. Likewise, 6+ spades at 12–14 HP can produce 2♠, and 7+ spades can also produce 3♠. These overlapping candidates may be intentional alternatives, but priority/choice is not encoded or verified.

### G-003 — Stress tests are structural, not semantic
The randomized stress test verifies runtime, output shape and candidate status. It does not independently prove:
- that each candidate's meaning matches the source;
- that every hand has the correct preferred call;
- that candidates are mutually compatible or prioritized correctly;
- that HP/STP values passed to evaluators are internally consistent;
- that every legal and meaningful call is represented.

## Next debugging order

1. Audit each evaluator for **missing candidates at boundaries** (including absent STP/stopper inputs).
2. Audit **overlapping strength bands and competing actions**, marking source-defined priority versus unresolved choice.
3. Audit **auction legality** at every generated candidate, not only structural shape.
4. Audit **input validation and metrics**, including rank aliases and derived-vs-supplied metrics.
5. Run exact boundary tables and randomized hands after each confirmed fix. CI verification remains pending until Actions is visible.
