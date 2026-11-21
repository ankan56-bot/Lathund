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

## Confirmed code defect

### D-002 — Weak Pass candidate could disappear on HP/STP disagreement or missing STP
**File:** `src/competitive/responsesAfterOvercall.js` — exact sequence `1♦–1♥–Pass–?`.

The source range is described as 0–8 HP/STP, but the original condition required HP ≤8 **and** supplied STP ≤8 to create an automatic Pass. If one metric qualified and the other did not, or STP was missing while HP was above 8, the Pass branch disappeared even though the source metric is unresolved.

**Fix:** Pass is automatic only when both supplied metrics are within 0–8. If either metric qualifies, the metrics disagree, or STP is missing, Pass is retained as `manual_review` rather than silently omitted.

**Regression tests:** `tests/competitive/responderPassMetricAmbiguity.test.js` covers HP-only qualification, STP-only qualification, missing STP, and agreement at 0–8. CI remains unverified.

## Gaps / potential logic defects requiring source or engine design decisions

### G-001 — Candidate generation does not resolve competing calls
Many evaluators can return multiple candidate calls for the same hand. This is intentional in the V1 candidate-only design, but the trainer does not yet have a verified prioritization/selection layer. Examples include:
- `1♠–2♦–Pass–?`: natural 2♥, forcing cue 2♠, 2NT, 3♣, and support/other branches may overlap by strength/shape.
- Balancing `1♥–Pass–Pass–?`: 2-level and 3-level minor/major candidates overlap for 7+ card suits and 12–14 HP.
- Takeout-double advancer: weak natural, cue-bid, invitational and game candidates may overlap where HP/STP are not the same metric.

No priority is invented in this audit. Exact source and selection semantics must be established before activating a decision layer.

### G-002 — Balancing level overlaps
In `balancingAfterOneHeart.js`, 6+ minor at 8–14 HP produces a 2-level call, while 7+ minor at 12–14 HP also produces a 3-level call. Likewise, 6+ spades at 12–14 HP can produce 2♠, and 7+ spades can also produce 3♠. These overlapping candidates may be intentional alternatives, but priority/choice is not encoded or verified.

### G-004 — More competing candidate overlaps found

The source ranges currently produce overlapping candidates in these exact modules:

- `responsesAfterOvercall.js`: 2♣ (5+ clubs, 10+ HP) and forcing cue 2♦ (10+ HP) can coexist; also weak/invitational heart raises can overlap other strength calls when HP and STP differ.
- `openerRebidAfterOvercall.js`: 2♣ (4+ clubs, 10–16 HP) overlaps forcing cue 2♦ (14–16 HP); 1NT/2NT can overlap natural club rebid at the same HP when shape/stopper conditions fit.
- `doublerAfterAdvancerCueBid.js`: 2NT (no major, diamond stopper, 12–14 HP) can overlap 3♣ (no major, 4+ clubs) at the same hand.
- `balancingAfterOneHeart.js`: 2-level and 3-level minor/major ranges overlap for 7+ cards and 12–14 HP.

These are recorded as **candidate conflicts/selection gaps**, not confirmed rule errors. The evaluator currently lists alternatives; the project still needs source-backed precedence or a trainer policy for presenting them.

### G-005 — Direct-overcall level overlap

In `directOvercalls.js`, the source ranges can generate several calls in the same suit:
- A 5+ card one-level overcall (10–16 HP) and a 6+ card jump to level 2 (6–10 HP) overlap at 10 HP.
- A simple 2-level overcall (6+ cards, 10–16 HP) and a jump to level 3 (7+ cards, 6–10 HP) overlap at 10 HP.
- A long suit can satisfy the 3- and 4-level jump requirements simultaneously (7+ and 8+ cards).

This is not marked as a confirmed error because the source may allow a hand-quality choice, but **the evaluator currently emits competing calls without priority**. It needs a source-backed level-selection policy or manual classification before the trainer can select one.

### G-006 — STP input validation is not centralized

Several evaluators use STP comparisons directly. The current modules do not share a single validation contract for STP inputs. Invalid values (for example negative numbers, strings, or non-finite values) can be treated differently across modules; some threshold comparisons may accept negative STP as qualifying for weak branches, while others simply suppress candidates.

This is a **confirmed input-validation gap**, but no bidding rule is changed in this pass. Next step is to inventory all STP-consuming evaluators and establish a shared input contract, then add tests for null, valid numeric values, negative values, strings, and non-finite values. Do not set an upper limit until the project's STP calculation definition is confirmed.

### G-003 — Stress tests are structural, not semantic
The randomized stress test verifies runtime, output shape and candidate status. It does not independently prove:
- that each candidate's meaning matches the source;
- that every hand has the correct preferred call;
- that candidates are mutually compatible or prioritized correctly;
- that HP/STP values passed to evaluators are internally consistent;
- that every legal and meaningful call is represented.

## Verification snapshot update

The initial pass adds seven regression test cases in two new test files; expected test total is now 163 (146 previous green + 10 earlier unverified additions + 7 new debugging cases). No latest Actions run is visible, so this is an expected count, not a verified result.

## Next debugging order

1. Audit each evaluator for **missing candidates at boundaries** (including absent STP/stopper inputs).
2. Audit **overlapping strength bands and competing actions**, marking source-defined priority versus unresolved choice.
3. Audit **auction legality** at every generated candidate, not only structural shape.
4. Audit **input validation and metrics**, including rank aliases and derived-vs-supplied metrics.
5. Run exact boundary tables and randomized hands after each confirmed fix. CI verification remains pending until Actions is visible.
