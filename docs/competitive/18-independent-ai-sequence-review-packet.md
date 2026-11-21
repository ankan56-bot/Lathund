# Independent AI review packet — Nordisk Standard competitive bidding

## Purpose
This packet is for an independent review of the current competitive-bidding sequence implementation. The reviewer should find omissions, contradictions, illegal auctions, incorrect candidate conditions, boundary bugs, and unclear sequence semantics. This is a review only: do not invent or change Nordisk Standard rules.

## Project guardrails
- Nordisk Standard and the user's settled rules are the controlling system.
- The Lathund/Masterregelbook is reference material, not automatically the rule. Conflicts must be reported, not silently resolved.
- 4NT is always an ace/key-card ask, never natural.
- Stenberg 2NT only applies as a direct response to an opening 1-suit bid: 1♣/1♦/1♥/1♠–2NT. Other 2NT sequences are not Stenberg.
- Splinter is disabled.
- Unusual 2NT is not activated; relevant branches are manual review only.
- No mechanical suit rotation. Review exact sequences and levels.
- HP and STP are separate. Do not assume one is a proxy for the other.
- Manual-review branches must not be treated as active rules.
- Main is untouched; review work branch `work/competitive-v1`.

## Exact active/candidate evaluator sequence inventory
| Context | Module | Status / review focus |
|---|---|---|
| Opponent opens 1♣/1♦/1♥/1♠ – ? | `directOvercalls.js` | Candidate generation; simple/jump level boundaries, takeout double and cue alternatives |
| 1♦–1♥–Pass–? | `responsesAfterOvercall.js` | Candidate + manual; HP/STP pass ambiguity, 2NT meaning, candidate overlap |
| 1♦–1♥–Pass–1♠–Pass–? | `openerRebidAfterOvercall.js` | Candidate + manual; opener rebids, stopper inputs, support and strength overlap |
| 1♦–X–Pass–? | `advancerAfterTakeoutDouble.js` | Candidate + manual; weak Pass threshold, natural calls, cue-bid, NT stopper |
| 1♦–X–Pass–1♥–Pass–? | `doublerRebidAfterWeakResponse.js` | Candidate + manual; Pass metric ambiguity, rebids and overlapping HP/STP |
| 1♦–X–Pass–2♦–Pass–? | `doublerAfterAdvancerCueBid.js` | Candidate; 2NT vs 3♣ overlap, shape branches |
| 1♥–Pass–Pass–? | `balancingAfterOneHeart.js` | Candidate + manual; 2/3-level overlaps, balancing ranges, X/cue branches |
| 1♦–X–1♥–? | `openerPartnerAfterTakeoutDouble.js` | Candidate; 10-STP overlap for 2♣/3♣ is manual |
| 1♠–2♦–Pass–? | `partnerAfterTwoLevelOvercall.js` | Candidate + manual; exact response meanings and boundary review |
| 1NT–2♣–Pass–? | `partnerAfterOpponentTwoClubsOverOneNT.js` | Candidate + manual; weak major caveat, invitation/game bands |
| 1NT–2♥–Pass–? | `partnerAfterOpponentTwoHeartsOverOneNT.js` | Candidate + manual; 2NT no-support definition, support STP |
| 1♥–2♥–Pass–? | `partnerAfterTwoSuitCueOverOneHeart.js` | Candidate + manual; preference metric, support/game |
| 1♠–2NT–Pass–? | `partnerAfterUnusualTwoNTOverOneSpade.js` | Manual-only; unusual 2NT inactive |

## Source-only/manual catalogs (not activated)
- Defense vs opponents' weak/preemptive 2♦/2♥/2♠ and higher openings.
- Responsive doubles, lead-directing doubles, Lightner double.
- Two-suited overcall examples.
- Exact 3♦ preempt – 3♥ overcall – Pass response context.
- Legal call windows after 3-/4-level preempts.
- 1NT–2♣–Pass–2♦–Pass–? inquiry continuation: source continuation table missing.
- Repeated takeout double: exact trigger and partner continuation threshold unresolved.

## Known review findings (verify independently; do not assume these are correct)
- D-001: rank 10 and T aliases could bypass duplicate-card validation; canonicalized for duplicate detection.
- D-002: weak Pass after 1♦–1♥–Pass–? could disappear when HP/STP conflicted or STP was absent; retained manual unless both metrics qualify.
- G-001: candidate generation does not resolve competing calls.
- G-002/G-004: balancing, responder and opener-rebid candidate overlaps.
- G-005: direct-overcall level overlaps at boundaries, including 10 HP and long-suit jump levels.
- Randomized stress tests are structural (runtime, output shape, uniqueness/legal auction order), not independent proof of semantic correctness.

## Reviewer instructions
For every exact sequence:
1. Reconstruct the auction and whose turn it is. Check all calls are legal and at the correct level.
2. Review each candidate's rule meaning, forcing status, point metric (HP/STP), suit-length condition, shape, stopper requirements and exact boundary inclusivity.
3. Check whether a branch can disappear because an input is absent, inconsistent, or at a boundary.
4. Check whether candidates duplicate the same action or compete without an explicit priority.
5. Check that a candidate is not generated for a hand that violates its stated condition.
6. Check for legal/meaningful calls that are omitted. Do not assume every legal call must be generated; distinguish “legal call” from “system-defined action.”
7. Review exact color/suit variants independently; never rotate examples mechanically.
8. Keep confirmed bugs, likely bugs, source ambiguities, missing continuations and selection-policy gaps in separate categories.
9. Provide exact hand examples for every claim, with HP and distribution shown. Use minimal counterexamples where possible.
10. Do not recommend rule changes. State what source passage or user decision would be needed to resolve ambiguity.

## Required output format
### Confirmed implementation errors
For each: sequence, exact hand, current output, expected behavior and evidence.

### Likely errors
For each: why suspicious, exact example, what evidence would confirm.

### Missing candidates
For each: exact sequence, hand, missing call/action and whether source supports it.

### Illegal or wrong-level candidates
For each: exact sequence, call, reason.

### Boundary defects
Table with metric, tested values immediately below/at/above, current output, expected source interpretation.

### Candidate-selection conflicts
List alternatives that coexist and whether source defines priority.

### Source ambiguities / unresolved
Do not resolve them by guessing.

### Overall sequence coverage
Rate each sequence: complete / partial / source-missing / manual-only, with reasons.

## Source and code links
Repository: https://github.com/ankan56-bot/Modular-from-NS
Branch: https://github.com/ankan56-bot/Modular-from-NS/tree/work/competitive-v1
Audit: `docs/competitive/17-debugging-and-gap-audit.md`
Sequence coverage: `docs/competitive/16-sequence-coverage-audit.md`
