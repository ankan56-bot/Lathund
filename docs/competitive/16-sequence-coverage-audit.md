# MOTHAND sequence coverage audit

This is a coverage/status audit, not a new rule source. It records exact sequences currently represented by candidate evaluators and the remaining manual boundaries.

## Exact sequence evaluators

| Exact context | Module | Activation |
|---|---|---|
| Opponent 1-suit opening – ? | Direct overcalls | Candidate generation; source strength/shape rules and legal levels tested |
| 1♦–1♥–Pass–? | Responder after direct overcall | Candidate; STP supplied; ambiguous Pass and 2NT remain manual |
| 1♦–1♥–Pass–1♠–Pass–? | Opener rebid | Candidate; stoppers/STP supplied; Splinter disabled |
| 1♦–X–Pass–? | Advancer after takeout double | Candidate; strong Pass manual |
| 1♦–X–Pass–1♥–Pass–? | Doubler rebid | Candidate; Pass measure ambiguous/manual |
| 1♦–X–Pass–2♦–Pass–? | Doubler after cue-bid | Candidate; exact sequence only |
| 1♥–Pass–Pass–? | Balancing | Candidate + manual branches; no direct-position ranges reused |
| 1♦–X–1♥–? | Opener's partner after double | Candidate; STP/stoppers supplied |
| 1♠–2♦–Pass–? | Partner after two-level overcall | Candidate + manual; exact source context |
| 1NT–2♣–Pass–? | Partner after opponent 2♣ overcall | Candidate + manual; weak major source caveat |
| 1NT–2♥–Pass–? | Partner after opponent 2♥ overcall | Candidate + manual; 2NT definition remains manual |
| 1♥–2♥–Pass–? | Partner after two-suited cue | Candidate + manual; preference metric unresolved |
| 1♠–2NT–Pass–? | Partner after unusual 2NT | Manual-review only; unusual 2NT is not activated |
| Opponents open 2♥ – ? | Defense vs weak 2♥ | Source catalog only; all actions manual-review, no weak-opening definition or approximate ranges activated |
| 1♦–X–2♦–? | Responsive double after opponents raise | Source catalog only; manual-review, Pass threshold and overlapping STP bands unresolved |
| 1NT–Pass–2♣–? / 1NT–Pass–2♥–? | Lead-directing doubles | Exact examples cataloged; good-suit threshold remains manual, not activated |
| Opponent 1♣/1♦/1♥/1♠ openings – cue/2NT examples | Two-suited overcalls | Four source examples cataloged; opening-strength and good-suit criteria qualitative; unusual 2NT disabled |
| Slam contract – double | Lightner double | Source note only; exact trigger and lead-selection algorithm absent; inactive |

## Locked exclusions / unresolved source items

- No mechanical suit rotations; each context must be source-checked.
- Splinter disabled in V1.
- 4NT remains ace/key-card ask, never natural.
- Stenberg 2NT applies only to direct response to an opening 1-suit bid.
- Repeated takeout double remains manual because the exact trigger and partner continuation threshold are not resolved.
- Responsive, lead-directing, Lightner and other specialized doubles are not activated without exact source sequence.
- OSTÖRD is unchanged.

## Verification snapshot

- 146 Node tests passed in the previous verified green run (2026-11-21). Ten additional test cases were added in this work stream across eight new test files and two existing test files (156 expected total if all are included); latest CI verification is pending and no Actions run is currently visible.
- Deterministic randomized stress: 1,000 complete random hands through 13 evaluators = 13,000 evaluator calls.
- Stress checks hand validity, runtime safety, result shape and candidate status.
- Latest tested branch: `work/competitive-v1`.


## Newly cataloged source context

Defense against an exact weak 2♥ opening is recorded in `docs/mothand/10-defense-vs-weak-two-heart-opening.md` and `tests/fixtures/mothand/defense_vs_weak_2h.json`. It is deliberately source-review only: the opening definition and approximate bands remain unresolved. Automated fixture tests verify the catalog and its guardrails, not bidding quality.


Responsive-double exact source context is cataloged in `docs/mothand/11-responsive-double-after-opponents-raise.md` with a source-review fixture. No general responsive-double interpretation is activated.


Lead-directing double examples are cataloged in `docs/mothand/12-lead-directing-doubles-exact-1nt-contexts.md`. The convention is not generalized beyond these source contexts.


The two-suited overcall source examples are documented in `docs/mothand/13-two-suited-overcall-source-examples.md`; they remain catalog-only.


Lightner double source boundary is documented in `docs/mothand/14-lightner-double-source-note.md`; it remains inactive and is distinct from lead-directing doubles.


The Masterregelbok v13 MOTHAND boundary matrix is cataloged in `docs/mothand/17-masterregelbook-v13-mothand-boundary-matrix.md`, with a source-review fixture and guardrail test. It records categories and module boundaries without activation.


Fixture integrity tests now verify exact-auction catalogs have unique case IDs, auction/call/meaning/source/status fields, and specialized source-review fixtures retain manual guardrails. This is structural validation only, not a rule-quality claim.

The weak-opening STÖRD project boundary now also has a machine-readable fixture (`tests/fixtures/mothand/weak_opening_stord_boundary_v13.json`) and a dedicated test. It remains inactive and keeps penalty-double semantics separate from MOTHAND chapter-9 source examples.


Direct-overcall level classification was cross-checked against Masterregelbok v13: simple 2-level calls are no longer treated as jumps solely by level; lower suits' simple 2-level overcalls are represented, jump overcalls now cover levels 2–4 with 6/7/8-card requirements, and the uncertain 5-card/11+ branch is manual. The level-specific evaluator/fixture tests are green.

The direct-overcall evaluator also passes a deterministic 1,000-hand stress check across all four opening suits, verifying candidate uniqueness and auction legality for generated contract calls.


Direct-overcall strength/quality conflict M-17 is recorded in the ambiguity register and its source-review fixture. This preserves the earlier NS decision (including the good-suit definition) against the Masterregelbook v13 table 186 summary; no automatic precedence is assumed.


M-18 records the 9-point Pass boundary after `1♠–2♦–Pass`: exact source 0–9 HP/STP vs generic v13 table 187 0–8. The evaluator keeps the entire Pass branch manual; no threshold is auto-resolved.


The weak-opening STÖRD boundary file is now explicitly scoped to our weak opening followed by opponent interference. Separate MOTHAND contexts for opponents' 2♦/2♥/2♠ and higher preempts are inventoried in `docs/mothand/19-mothand-weak-preempt-contexts.md`; no suit rotation or rule inference.


Partner response after direct overcall exact contexts have been cross-checked against Masterregelbook v13 table 187 in `docs/mothand/20-partner-responses-after-overcalls-v13-crosscheck.md`. Core 1♦–1♥ sequence matches the generic boundaries; 1♠–2♦ Pass 9-point conflict remains manual under M-18.


Takeout-double responses and doubler rebids were cross-checked against Masterregelbook v13 table 187 in `docs/mothand/21-takeout-double-response-v13-crosscheck.md`; unresolved strong Pass and HP/STP metric boundaries remain manual.


Balancing after exact 1♥–Pass–Pass is cross-checked against v13 table 186 in `docs/mothand/22-balancing-v13-crosscheck.md`. Position and NT ranges match; relative 2–3 HP adjustment and double/two-suited branches remain manual.


Source availability is documented in `docs/mothand/23-source-availability-audit.md`: current cross-checks use Masterregelbook v13 where stated; inherited Lathund page references were not independently re-opened against the original PDF during this pass.


Weak-preempt defense after exact 2♦ and 2♠ is now mapped in `docs/mothand/24-weak-preempt-2d-2s-context-mapping.md` with a structural fixture/test. These are generic source-category/legal-context mappings only; no exact ranges, meanings or actions are activated, and no 2♥ table rotation is used.


The generic source categories for interference over 1NT after exact 2♦ and 2♠ overcalls are cataloged in `docs/mothand/25-1nt-interference-2d-2s-exact-context-gap-catalog.md`. Exact meanings/forcing status remain manual; 2NT and 3-level interference are not extracted. No evaluator is activated.


The exact response example after opponents' 3♦ preempt, our 3♥ overcall, and Pass is cataloged in `docs/mothand/26-response-after-preempt-overcall-3d-3h.md`. Candidate meanings/ranges are preserved from the extracted source, but all branches remain manual review until the original source and exact seat context are independently confirmed. HP/STP separation and settled 4NT ace-ask semantics are asserted by fixture test.


A structural legality test was added for the new source catalogs: it checks candidate-call uniqueness and that candidate contracts are above the current auction contract. This is a basic auction-order guard, not a semantic bidding test.


Legal candidate-call windows after exact 3-/4-level preempts are cataloged in `docs/mothand/27-defense-vs-3-and-4-level-preempts-legal-windows.md` and added to the structural legality fixture. This checks auction order only; all meanings, thresholds, doubles/cue interpretations and continuations remain manual. Natural NT is not inferred and 4NT remains the settled ask.


Exact partner responses after opponents' 2♣ overcall of our 1NT are cataloged in doc 28 and fixture-tested. The source table is preserved verbatim by context; all candidates remain manual. Pass, double, NT, cue and minor actions are not inferred.

Repeated takeout double source wording is expanded in doc 29 into a trigger checklist and boundary fixture. The second-double 17+ HP statement is retained, but the exact auction trigger, partner continuation threshold and shape are unresolved. Responsive double and doubler rebid after weak response remain separate contexts. No activation.


Doc 30 records the follow-up auction 1NT–2♣–Pass–2♦–Pass–? after the source's longest-major inquiry. The extracted source gives the inquiry meaning but no response table; an empty candidate fixture and test prevent invented responses. Manual/source-retrieval only.


Ambiguity register M-19/M-20 now records the repeated takeout double trigger boundary and the missing continuation after the 1NT–2♣–2♦ longest-major inquiry.


A deterministic 1,000-hand randomized test was added for the exact 1♦–1♥–Pass responder module. It checks candidate-call uniqueness and auction legality above the current 1♥ contract; this is structural stress, not semantic rule validation.


Code review found a completeness bug in the exact two-suited-cue response module: the 2♠ preference branch could disappear when HP exceeded 10 but STP was absent, despite the source metric being unresolved HP/STP. The branch now remains manual in that case, with a regression fixture. This does not activate the rule or resolve the source ambiguity.


Review of opener's partner after takeout double found an exact 10-STP overlap in club responses: 2♣ source band 6–10 and 3♣ band 10–12. Since the source does not resolve priority, both calls now remain manual at exactly 10 STP; candidate bands are split 6–9 and 11–12. M-21 and a regression test record this boundary.
