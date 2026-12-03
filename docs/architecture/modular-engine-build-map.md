# Modular engine build map

## Absolute architecture constraint
No bidding logic belongs in a monolithic engine file. `src/engine/engine.js` is a public facade only. `src/engine/chooseBid.js` orchestrates small modules and contains no system rule tables. Each sequence family has its own evaluator, tests and stable rule IDs.

## Layers
- `src/core/hand.js`: card validation, HP, shape and balanced classification.
- `src/core/bids.js`: bid parsing, bid order and legal next-bid helper.
- `src/core/auction.js`: auction state, turn order and permanent module routing.
- `src/core/fit.js`, `points.js`, `stoppers.js`, `goalSelection.js`, `opponents.js`: fit, STP, stopper, partner min/max and opponent range logic.
- `src/modules/ostord/opening.js`: opening priorities, weak preempts and suit tie-breaks.
- `src/modules/ostord/oneNT/`: 1NT first response, Stayman, transfers, superaccepts and mapped continuations.
- `src/modules/ostord/twoNT/`: 2NT first response, Stayman and transfer sequence nodes.
- `src/modules/ostord/suitResponses.js`: first responses to one-level suit openings, raises, weak jumps and one-/two-over-one.
- `src/modules/ostord/stenberg.js`: direct Stenberg 2NT after a one-level suit opening only.
- `src/modules/ostord/strong2C/`: positive/negative response, opener rebid and selected 3NT continuations.
- `src/modules/stord/familyA.js`, `families/familyB.js` through `familyN.js`: separate STÖRD sequence evaluators.
- `src/modules/stord/dispatcher.js`: sequence family selection only.
- `src/modules/mothand/`: independent MOTHAND routing and candidate evaluators.
- `src/competitive/`: source-derived MOTHAND candidate logic retained as separate modules.
- `src/simulation/deals.js`: deterministic full-deck deal generator and opening-batch simulator.
- `rules/active/`: normalized active rules with source/version references.
- `tests/`: isolated core, OSTÖRD, STÖRD, MOTHAND and simulation tests.

## Implemented code slices
- CORE: 13-card validation, rank-ten alias normalization, HP and exact balanced-shape classification; auction state and legal-bid helpers; fit confirmation; side-suit EP and partnership trump-length STP; stopper patterns; partner min/max target calculation; four-hand opponent-range validation.
- OSTÖRD opening: 1NT 15–17 balanced has priority over a five-card major; 2NT 20–21 balanced; strong 2♣; one-level suit opening; weak preempts; 4-4-4-1 tie-break; fourth hand opens from 11 HP after three passes.
- OSTÖRD one-suit responses: 4+ support raises, direct Stenberg at 13+ STP only as the immediate response to a one-level suit opening, weak jumps, one-over-one, two-over-one and 1NT response.
- OSTÖRD 1NT: first response, Stayman, transfers, mandatory transfer acceptance, superaccepts, selected invites and continuation branches. 4NT follows the settled ace/key-card meaning, with only the exact 1NT–4NT 16-HP quantitative exception.
- OSTÖRD 2NT: first response, Stayman and transfer branches.
- OSTÖRD strong 2♣: positive/negative response, balanced opener rebids at 22–24 and 25–27 HP, unbalanced five-card rebid and selected responder branches after 3NT.
- STÖRD: permanent activation and separate A–N evaluator modules. Opponent-action detection uses partnership sides, not seat inequality, so partner's own earlier response cannot be mistaken for an opponent overcall. Family D uses the same partnership-aware helper. Family L explicitly refuses to use 4NT as a natural game bid and separates 25 HP for 3NT from 26 STP for major game and 28 STP for minor game. Unknown NT ranges, unsupported cue meanings, undefined double types and unconfirmed support raises are not guessed.
- MOTHAND: opponent opening routes to a separate module. Exact direct-overcall, partner-response, takeout-double, balancing, two-suited cue, weak-2♥ defense and selected 1NT-interference candidate catalogs are routed by literal auction context. These remain candidate/manual-review results, not automatic bid selection.
- Simulation: deterministic seeded 52-card deal generation, 200-deal structural test and existing randomized candidate-evaluator stress tests.

## Known explicit coverage gaps
- STÖRD family A per-sequence NT ranges, support-raise levels and later negative-double continuations are incomplete.
- STÖRD family B's 10+ HP redouble candidate is restricted to the immediate response after a one-level suit opening is doubled; later/intervening-call auctions do not reuse it. The remaining weak-response matrix is incomplete and stays manual.
- STÖRD family C non-penalty responses after 1NT overcall are incomplete.
- STÖRD families I/K preserve state conservatively; they do not invent unconfirmed natural continuations.
- STÖRD family J requires explicit `artificialMeaning` and `shownSuits`; if either is missing, it passes for manual review and does not invent a natural fallback.
- MOTHAND exact-sequence candidate evaluators are now routed for partner responses after 1♦–1♥, partner responses after 1♠–2♦, the overcaller rebid after 1♦–1♥–Pass–1♠–Pass, advancer after 1♦–X–Pass, doubler's partner after 1♦–X–1♥, doubler rebid after 1♦–X–Pass–1♥–Pass, cue-bid continuation after 1♦–X–Pass–2♦–Pass, balancing after 1♥–Pass–Pass, the 1♥–2♥ two-suited cue example, and manual-only partner-response catalogs after 1NT–2♣, 1NT–2♥ and the 1♠–2NT two-suited overcall, plus the exact weak 2♥ defense table. Direct one-level overcall candidates are now explicitly restricted to one-level openings, preventing them from leaking into weak-two auctions. These return candidate/manual-review lists, not automatic selected calls. Every candidate is filtered through auction legality; illegal source-table candidates are returned separately as rejected. Other source catalogues remain inactive.
- Strong 2♣ positive 2♦ followed by opener's 2NT rebid is explicitly held for manual review with a dedicated rule ID; no responder continuation is invented. The 2♥ negative response followed by 2NT is passable with 0–2 HP.
- 2NT after a disturbed weak two is a separate sequence-specific 2NT action, never labelled Stenberg. 2NT and 1NT continuation branches not explicitly represented in the source remain pending.
- Zone/Law, generalized defensive trick counting and unspecified artificial 1NT defenses remain inactive.

## STÖRD selection order
The dispatcher respects the source order: exact sequence rule; previous force status; defined convention/double/redouble; approved natural candidates; MÅLVAL; sequence-specific tie-break; conservative natural fallback. Family-local rules never override this order.

## Source and activation discipline
STÖRD v1.4 is normative for STÖRD; OSTÖRD v14 is normative for OSTÖRD. No mechanical suit rotation. A rule is activated only where the source and settled project decisions provide enough exact information. Gaps remain explicit.

## Verification
Latest GitHub Actions run 46672945183 passed on commit a2c0a7eba1c90bc8ffab75fa61779577511ab075: 265 tests passed, 0 failed. A subsequent documentation-only update records this result. The suite includes the 13,000-evaluation randomized candidate stress test and the 200-deal structural simulation. This is a structural/regression pass, not proof that every auction family is semantically complete. The suite includes the existing 13,000-evaluation randomized candidate stress test and the 200-deal structural simulation. This is a structural/regression pass, not proof that every auction family is semantically complete.
