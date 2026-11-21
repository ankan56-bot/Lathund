# Competitive rule status register

| Rule ID | Description | Status | Notes |
|---|---|---|---|
| COMP_PASS | Pass | Candidate | Always available |
| COMP_OVERCALL_1LEVEL | Natural 1-level overcall | Executable candidate | 10–16 HP, 5+ |
| COMP_OVERCALL_2LEVEL_NONJUMP | Natural non-jump 2-level overcall | Executable candidate | 10–16 HP, normally 6+; exact legal cases restricted |
| COMP_JUMP_OVERCALL | Jump overcall | Executable candidate | 6–10 HP, 6+; legality checked |
| COMP_1NT_OVERCALL | Natural 1NT | Conditional candidate | 15–17 balanced + explicit stopper |
| COMP_TAKEOUT_DOUBLE_STANDARD | Standard distributional takeout double | Executable candidate | 12–16 HP, 3+ all unbid, opener suit 0–2 |
| COMP_TAKEOUT_DOUBLE_STRONG | Strong takeout double | Conditional candidate | 17+; balanced 17 manual, 18+ balanced candidate |
| COMP_CUEBID_5_5 | Two-suited cue action | Manual review | Source exactness unresolved |
| COMP_RESP_1D_1H_PASS | Exact responder sequence after 1♦–1♥–Pass | Executable candidates | STP supplied; 2NT and 4♥ remain manual; no suit rotations |
| COMP_UNUSUAL_2NT_5_5 | 2NT two-suited action | Manual review | Detects 5–5 in lowest two unbid suits; no strength/sequence activation |
| COMP_OPENER_REBID_1D_1H_P_1S | Opener rebid after responder's 1♠ | Executable candidates | Exact sequence only; STP/stoppers supplied; splinter disabled |
| COMP_ADV_1D_X_P | Advancer after 1♦–X–Pass | Executable candidates | Exact sequence; STP/stoppers supplied; strong pass manual |
| COMP_DOUBLER_REBID_1D_X_P_1H_P | Doubler rebid after 1♦–X–Pass–1♥–Pass | Executable candidates | Exact sequence; STP/stoppers supplied; Pass strength wording manual |
| COMP_DOUBLER_CUE_1D_X_P_2D_P | Doubler responds to advancer cue-bid | Executable candidates | Exact sequence only; stopper supplied for NT; no variants inferred |
| COMP_REPEATED_TAKEOUT_DOUBLE | Repeated takeout double | Manual review | Exact auction/context and partner continuation threshold not defined; no action activated |
| COMP_BAL_1H_P_P | Balancing after 1♥–Pass–Pass | Executable candidates + manual | Exact context; double and 2♥ branches manual; direct-position thresholds not reused |
| COMP_OPENER_PARTNER_1D_X_1H | Opener's partner after 1♦–X–1♥ | Executable candidates | Exact sequence; STP/stoppers supplied; no variants inferred |
| COMP_RESP_1S_2D_PASS | Partner after 1♠–2♦–Pass | Executable candidates + manual | Exact sequence; Pass metric ambiguous; STP/stoppers supplied; no variants inferred |
| COMP_VS_1NT_2C_PASS | Partner after 1NT–2♣–Pass | Executable candidates + manual | Exact sequence; weak major responses manual due source caveat; STP supplied |
| COMP_VS_1NT_2H_PASS | Partner after 1NT–2♥–Pass | Executable candidates + manual | Exact sequence; 2NT definition manual; STP supplied |
| COMP_CUE_1H_2H_PASS | Partner after 1♥–2♥ two-suited cue | Executable candidates + manual | Exact sequence; preference metric manual; STP supplied |
| COMP_UNUSUAL_1S_2NT_PASS | Partner after 1♠–2NT unusual | Manual review only | Exact sequence recorded; underlying unusual 2NT remains disabled; no activation |

## Test coverage snapshot

- Exact-sequence positive and negative tests cover the implemented candidate families.
- Boundary tests have been expanded for direct overcalls, takeout doubles, balancing, responder raises, two-level overcall responses, and defense after opponent's 2♣/2♥ over 1NT.
- Deterministic randomized stress test: 1,000 valid 13-card hands × 13 evaluators = 13,000 evaluations. It checks evaluator runtime safety, candidate-array structure, and candidate status values.
- Passing CI is required before the branch is treated as validated. Source ambiguities remain manual and are not promoted by test coverage.
