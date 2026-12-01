# Modular-from-NS

A new, modular bridge bidding trainer built from Nordisk Standard source material.

## Development guardrails
- OSTÖRD / undisturbed bidding is a locked reference and must not be modified during STÖRD or MOTHAND work.
- Lathunden's chapters 8 and 9 are source material for examples and expansion; they have not been edited.
- Source-extracted rules are stored separately from activated engine rules.
- No mechanical suit rotation. Every auction sequence must be checked for legality, level, forcing status, strength, length, support, stopper and meaning.
- Settled system decisions take precedence. Conflicts are flagged; no silent rule changes.
- Version 1 modules marked MANUAL or DISABLED remain non-automatic.

## Modular build architecture
- [Modular engine build map](docs/architecture/modular-engine-build-map.md) — strict file/module boundaries; no monolithic bidding engine.

## Current work
- [Initial debugging and gap audit](docs/competitive/17-debugging-and-gap-audit.md) — confirmed validation defect and unresolved candidate-selection overlaps.
- [Independent AI sequence review packet](docs/competitive/18-independent-ai-sequence-review-packet.md) — exact evaluator sequence inventory, review guardrails and required report format.
- [Competitive bidding engine V1 foundation](docs/competitive/01-engine-v1.md) — branch `work/competitive-v1`; direct-overcall candidate evaluator and tests.
- [Competitive rule status register](docs/competitive/02-rule-status.md)
- [First exact response sequence after direct overcall](docs/competitive/03-response-after-direct-overcall.md)
- [Opener rebid after responder's new suit](docs/competitive/04-opener-rebid-after-new-suit.md)
- [Advancer after takeout double](docs/competitive/05-advancer-after-takeout-double.md)
- [Doubler rebid after weak response](docs/competitive/06-doubler-rebid-after-weak-response.md)
- [Doubler after advancer cue-bid](docs/competitive/07-doubler-after-cue-bid.md)
- [Repeated takeout double — manual review](docs/competitive/08-repeated-takeout-double-manual-review.md)
- [Balancing after 1♥](docs/competitive/09-balancing-after-1h.md)
- [Opener's partner after takeout double](docs/competitive/10-opener-partner-after-takeout-double.md)
- [Partner after two-level overcall](docs/competitive/11-partner-after-two-level-overcall.md)
- [Partner after opponent's 2♣ over 1NT](docs/competitive/12-partner-after-opponent-2c-over-1nt.md)
- [Partner after opponent's 2♥ over 1NT](docs/competitive/13-partner-after-opponent-2h-over-1nt.md)
- [Partner after two-suited cue over 1♥](docs/competitive/14-partner-after-two-suited-cue-over-1h.md)
- [Partner after unusual 2NT over 1♠ — manual only](docs/competitive/15-partner-after-unusual-2nt-over-1s-manual.md)
- [Exact weak 2♥ defense — manual candidate catalog](docs/mothand/25-weak-2h-defense-exact-evaluator.md)
- [Weak 2♥ defense fixture](tests/fixtures/mothand/defense_after_weak_2h.json)
- [MOTHAND source extraction index](docs/mothand/README.md)
- [Comparison with Masterregelbok v11](docs/mothand/02-master-rulebook-comparison.md)
- [Sequence expansion worklist](docs/mothand/03-sequence-expansion-worklist.md)
- [Direct overcall matrix](docs/mothand/04-direct-overcall-sequence-matrix.md)
- [Direct takeout-double matrix](docs/mothand/05-direct-takeout-double-matrix.md)
- [Partner responses sequence map](docs/mothand/06-partner-responses-sequence-map.md)
- [Partner response test catalog](tests/fixtures/mothand/partner_responses_after_overcall.json)
- [Partner response candidate hands](tests/fixtures/mothand/partner_responses_candidate_hands.json)
- [Takeout double continuation map](docs/mothand/07-takeout-double-continuation-map.md)
- [Takeout double test catalog](tests/fixtures/mothand/takeout_double_continuations.json)
- [Balancing sequence map](docs/mothand/08-balancing-sequence-map.md)
- [Balancing test catalog](tests/fixtures/mothand/balancing_sequences.json)
- [Source ambiguity register](docs/mothand/09-source-ambiguities-register.md)
- [Chapter 8 STÖRD source inventory](docs/stord/01-lathund-source-inventory.md)
- [Source-only MOTHAND rule data](rules/mothand/source/)
- [Initial direct-overcall fixture catalog](tests/fixtures/mothand/direct_overcalls.json)

## Automated verification
- `tests/competitive/randomizedStress.test.js` runs 1,000 deterministic random 13-card hands through 13 competitive evaluators (13,000 evaluations), checking runtime safety and candidate shape.
- Added strict boundary tests for balancing and defenses after opponent 2♣/2♥ over 1NT; source ambiguities remain `manual_review`.
- Latest verified Node 20 CI: 264 tests passed, 0 failed (commit `9ad04580a216387a83f430bc7561db5670af3b03`).
- The suite includes the 13,000-evaluation randomized candidate stress test and 200 seeded-deal structural test. These are structural/regression checks, not proof of semantic completeness.

## Status
The repository contains source extraction, comparison, fixtures and the modular bidding-engine implementation on `work/dual-engine-v14-stord-v1`. CORE and OSTÖRD opening/responses (1NT, 2NT, suit responses, direct Stenberg and selected strong 2♣ branches), STÖRD families A–N, and MOTHAND sequence evaluators are separated into small modules. MOTHAND now covers exact direct-overcall candidate contexts, partner responses after 1♦–1♥ and 1♠–2♦, selected takeout-double continuations, balancing, two-suited cue responses, manual-only 1NT interference responses, the 1♠–2NT unusual-suit continuation, and the exact weak 2♥ defense table. MOTHAND remains candidate/manual-review analysis rather than automatic bid selection. STÖRD family J does not invent a natural fallback when an artificial meaning is unknown; family L separates 25 HP for 3NT from 26 STP for major game and 28 STP for minor game and reserves 4NT for ace/key-card asks. Some branches intentionally remain conservative or pending where the exact sequence thresholds are not fully specified. The earlier candidate evaluators on `work/competitive-v1` remain separate. OSTÖRD remains untouched.

- [Competitive sequence gap map](docs/mothand/15-competitive-sequence-gap-map.md) — source retrieval worklist for remaining contexts.
