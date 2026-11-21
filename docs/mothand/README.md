# Mothand and disturbed bidding source work

This repository is being built from the source material and the user's settled system decisions.

## Guardrails
- **OSTÖRD is locked**: never alter it while implementing STÖRD/MOTHAND.
- Chapters 8 and 9 in the supplied Lathund were not modified by the user; they are source material for examples and expansion.
- Extracted source text is kept separate from activated rules.
- No mechanical suit rotation: every sequence needs exact auction legality and sequence review.
- User-established system decisions override conflicting source examples; conflicts are flagged for explicit review rather than silently reconciled.
- Source labels such as Stenberg, 4NT, and splinter are not automatically activated. Validate the exact sequence against the settled system.

## Source extraction status
| Area | File | Status |
|---|---|---|
| Chapter 9 general direct overcalls and takeout double | `rules/mothand/source/overcalls.json` | Extracted |
| Jump overcalls | `rules/mothand/source/jump_overcalls.json` | Extracted |
| Two-suited overcalls | `rules/mothand/source/two_suited_overcalls.json` | Extracted examples, not expanded |
| Defense against weak/preemptive openings | `rules/mothand/source/defense_vs_preempts.json` | Extracted |
| Responses after partner's overcall | `rules/mothand/source/responses_after_overcall.md` | Extracted; sequence-specific |
| Responses and continuations after takeout double | `rules/mothand/source/responses_after_takeout_double.md` | Extracted |
| Responsive, lead-directing and Lightner doubles | `rules/mothand/source/special_doubles.json` | Extracted |
| Balancing and unusual notrump | `rules/mothand/source/balancing_and_unusual_notrump.md` | Extracted; requires system reconciliation |
| Competition, Law and sacrifices | `rules/mothand/source/competitive_bidding_and_law.md` | Extracted as guidelines |
| Chapter 8 STÖRD source inventory | `docs/stord/01-lathund-source-inventory.md` | Extracted; existing rules untouched |
| Direct overcall sequence matrix | `docs/mothand/04-direct-overcall-sequence-matrix.md` | First sequence expansion pass |
| Direct takeout-double matrix | `docs/mothand/05-direct-takeout-double-matrix.md` | Source-shape expansion by opening suit |
| Direct overcall fixtures | `tests/fixtures/mothand/direct_overcalls.json` | 5 hand fixtures validated |
| Partner response sequence map | `docs/mothand/06-partner-responses-sequence-map.md` | Source sequence expansion; not executable |
| Partner response catalog | `tests/fixtures/mothand/partner_responses_after_overcall.json` | 24 source-derived auction cases; no hand fixtures yet |
| Partner response candidate hands | `tests/fixtures/mothand/partner_responses_candidate_hands.json` | 10 candidate hands; 13-card and HCP checks pass; not executable |
| Takeout double continuation map | `docs/mothand/07-takeout-double-continuation-map.md` | Source response/rebid expansion; not executable |
| Takeout double catalog | `tests/fixtures/mothand/takeout_double_continuations.json` | 31 source-derived auction cases; no hand fixtures yet |
| Balancing sequence map | `docs/mothand/08-balancing-sequence-map.md` | Source expansion; unusual 4NT examples excluded by settled rule |
| Balancing catalog | `tests/fixtures/mothand/balancing_sequences.json` | 12 source-derived auction candidates; no hand fixtures yet |
| Source ambiguities register | `docs/mothand/09-source-ambiguities-register.md` | 12 ambiguity/conflict items; explicit handling |
| Direct takeout-double fixtures | `tests/fixtures/mothand/direct_takeout_doubles.json` | 4 hand fixtures validated |
| Defense vs exact weak 2♥ opening | `docs/mothand/10-defense-vs-weak-two-heart-opening.md` | Source candidates cataloged; manual-review only, no activation |
| Responsive double exact 1♦–X–2♦–? | `docs/mothand/11-responsive-double-after-opponents-raise.md` | Source table cataloged; manual-review only; no activation |
| Lead-directing double exact 1NT–Pass–2♣/2♥–? | `docs/mothand/12-lead-directing-doubles-exact-1nt-contexts.md` | Exact source examples cataloged; manual-review only; no activation |
| Two-suited overcall source examples | `docs/mothand/13-two-suited-overcall-source-examples.md` | Four exact source contexts cataloged; manual-review only; no activation |
| Lightner double source note | `docs/mothand/14-lightner-double-source-note.md` | Source definition cataloged; no exact trigger/lead algorithm; inactive |

## Next work
1. Compare each extracted item with the current Masterregelbok and existing repository rules.
2. Assign statuses: **reusable**, **already implemented**, **needs expansion**, **conflict**, or **unresolved**.
3. Build a sequence-specific test matrix (exact auction, legal bid, meaning, range, length, distribution, forcing status, partner continuations).
4. Continue sequence-by-sequence expansion and build hand fixtures.
5. Only then activate rule modules.

| Competitive sequence gap map | `docs/mothand/15-competitive-sequence-gap-map.md` | Worklist for uncataloged contexts; no new rules activated |

| Weak-preempt defense project boundary | `docs/mothand/16-weak-preempt-defense-project-boundary.md` | Masterregelbok v13 STÖRD rules kept separate from chapter 9 MOTHAND source example; no activation |

| Masterregelbok v13 MOTHAND boundary matrix | `docs/mothand/17-masterregelbook-v13-mothand-boundary-matrix.md` | Source/project boundaries cataloged; manual/inactive only |

| Direct overcall strength/quality conflict | `docs/mothand/17-direct-overcall-strength-quality-conflict.md` | Prior NS rule vs v13 table 186; unresolved, candidate evaluator not activated |

| Pass threshold after 1♠–2♦ | `docs/mothand/18-pass-threshold-after-two-level-overcall.md` | Exact source 0–9 vs generic v13 0–8; manual only |

| MOTHAND weak-preempt context inventory | `docs/mothand/19-mothand-weak-preempt-contexts.md` | Opponent 2♦/2♥/2♠ and higher preempts listed separately; no rules inferred |

| Partner responses after overcalls v13 cross-check | `docs/mothand/20-partner-responses-after-overcalls-v13-crosscheck.md` | Exact sequence comparison; M-18 9-point pass remains manual |

| Takeout-double responses v13 cross-check | `docs/mothand/21-takeout-double-response-v13-crosscheck.md` | Exact advancer/doubler contexts; unresolved strength metrics remain manual |

| Balancing after 1♥–Pass–Pass v13 cross-check | `docs/mothand/22-balancing-v13-crosscheck.md` | Candidate ranges compared; 2–3 HP adjustment remains manual |

| Source availability audit | `docs/mothand/23-source-availability-audit.md` | Original Lathund PDF not currently found; inherited references are not independently verified |

| Weak preempt exact 2♦ and 2♠ category mapping | `docs/mothand/24-weak-preempt-2d-2s-context-mapping.md` | Generic source-category/legal-context mapping only; manual-review; no exact rules activated |
| Weak preempt 2♦/2♠ mapping fixture | `tests/fixtures/mothand/weak_preempt_2d_2s_context_mapping.json` | Structural catalog fixture; 2NT after 2♠ is legal but manual under generic NT source category |

| Interference over 1NT exact 2♦/2♠ catalog | `docs/mothand/25-1nt-interference-2d-2s-exact-context-gap-catalog.md` | Generic source category only; manual; 2NT/3-level interference not extracted |
| 1NT interference 2♦/2♠ fixture | `tests/fixtures/mothand/interference_over_1nt_2d_2s.json` | Structural catalog; no evaluator/activation |

| Exact response after 3♦ preempt and 3♥ overcall | `docs/mothand/26-response-after-preempt-overcall-3d-3h.md` | Exact source example; manual-review only; HP/STP and 4NT guardrails |
| Exact 3♦–3♥ response fixture | `tests/fixtures/mothand/response_after_preempt_overcall_3d_3h.json` | Source example structural fixture; no activation |

| Legal call windows after 3-/4-level preempts | `docs/mothand/27-defense-vs-3-and-4-level-preempts-legal-windows.md` | Auction legality inventory only; meanings/ranges unassigned |
| 3-/4-level preempt legal-window fixture | `tests/fixtures/mothand/defense_vs_3_4_level_preempts_legal_windows.json` | Structural legality fixture, manual only |

| Partner response after 1NT–2♣ | `docs/mothand/28-partner-response-after-1nt-2c.md` | Exact source example; manual-review only; no activation |
| 1NT–2♣ partner response fixture | `tests/fixtures/mothand/partner_response_after_1nt_2c.json` | Source example fixture, HP/STP distinctions retained |
| Repeated takeout double trigger boundary | `docs/mothand/29-repeated-takeout-double-trigger-boundary.md` | Source trigger incomplete; manual only; separate from responsive double and doubler rebid |
| Repeated takeout double fixture | `tests/fixtures/mothand/repeated_takeout_double_trigger_boundary.json` | Source boundary fixture; no evaluator |

| Continuation after 1NT–2♣–2♦ inquiry | `docs/mothand/30-continuation-after-1nt-2c-2d-inquiry.md` | Exact follow-up context; extracted source continuation missing; no actions inferred |
| 1NT–2♣–2♦ inquiry fixture | `tests/fixtures/mothand/continuation_after_1nt_2c_2d_inquiry.json` | Empty candidate catalog intentionally; manual review |

| Direct-overcall responder randomized legality stress | `tests/competitive/randomizedResponderAfterDirectOvercallLegality.test.js` | 1,000 random hands; uniqueness and auction-order checks only |

| 2-suited cue response 2♠ preference missing-STP regression | `tests/competitive/partnerAfterTwoSuitCueOverOneHeart.test.js` | Manual candidate retained when HP > 10 but STP absent; ambiguity not resolved |

| 1♦–X–1♥ club-response overlap at 10 STP | `tests/competitive/openerPartnerAfterTakeoutDouble.test.js` | Both 2♣ and 3♣ manual at overlap; candidate bands exclude 10 |
