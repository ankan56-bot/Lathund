# Modular engine build map

## Absolute architecture constraint
No bidding logic belongs in a monolithic engine file. `src/engine/engine.js` is a public facade only. `src/engine/chooseBid.js` orchestrates small modules and contains no system rule tables. Each sequence family has its own evaluator, tests and stable rule IDs.

## Layers
- `src/core/hand.js`: card validation, HP, shape and balanced classification.
- `src/core/bids.js`: bid parsing, bid order and legal next-bid helper.
- `src/core/auction.js`: auction state, turn order, pass count and permanent module routing.
- `src/core/fit.js`, `stoppers.js`, `goalSelection.js`: fit, stopper and partner min/max target calculations.
- `src/modules/ostord/`: OSTÖRD v14 opening and future sequence nodes; one file per node family.
- `src/modules/stord/familyA.js`: natural suit overcall response.
- `src/modules/stord/families/familyB.js` through `familyN.js`: separate sequence-family evaluators.
- `src/modules/stord/dispatcher.js`: sequence family selection only.
- `src/modules/mothand/`: independent MOTHAND routing and candidate evaluators.
- `src/competitive/`: source-derived MOTHAND candidate logic retained as separate modules.
- `src/simulation/deals.js`: deterministic full-deck hand generator.
- `rules/active/`: normalized active rules with source/version references.
- `tests/`: isolated core, family, MOTHAND and simulation tests.

## Implemented code slices
- CORE: 13-card validation, rank-ten alias normalization, HP and exact balanced-shape classification; auction state and legal-bid helpers; fit confirmation; stopper patterns; partner min/max goal calculation.
- OSTÖRD: 1NT 15–17 balanced has priority over a five-card major; 2NT 20–21 balanced; strong 2♣; one-level suit opening; weak preempts; 4-4-4-1 tie-break; fourth hand opens from 11 HP after three passes.
- STÖRD: permanent activation and separate A–N evaluator modules. The documented thresholds and special branches are encoded where the source gives exact criteria. Unknown NT ranges, unsupported cue meanings, undefined double types and unconfirmed support raises are not guessed.
- MOTHAND: opponent opening routes to a separate module. The exact direct-overcall candidate evaluator is connected; other sequence contexts are explicitly marked pending.
- Simulation: deterministic seeded 52-card deal generation and 200-deal structural test.

## STÖRD selection order
The dispatcher respects the source order: exact sequence rule; previous force status; defined convention/double/redouble; approved natural candidates; MÅLVAL; sequence-specific tie-break; conservative natural fallback. Family-local rules never override this order.

## Source and activation discipline
STÖRD v1.4 is normative for STÖRD; OSTÖRD v14 is normative for OSTÖRD. No mechanical suit rotation. A rule is activated only where the source and settled project decisions provide enough exact information. Gaps remain explicit. In particular:
- Family A's per-sequence NT ranges and support-raise levels are incomplete.
- Family B's weak response matrix after takeout double is incomplete.
- Family C's non-penalty responses after 1NT overcall are incomplete.
- Family J requires explicit `artificialMeaning` and `shownSuits`.
- MOTHAND direct overcall selection and full continuation engine remain separate follow-up work.
- Zone/Law, generalized defensive trick counting and unspecified artificial 1NT defenses remain inactive.

## Verification
A Node 20 GitHub Actions workflow runs `npm test` on branch pushes and pull requests. Latest verified CI run: 197 tests passed, 0 failed. This includes the existing 13,000-evaluation randomized candidate stress test and the new 200-deal structural simulation. This is a structural/regression pass, not proof that every auction family is semantically complete.
