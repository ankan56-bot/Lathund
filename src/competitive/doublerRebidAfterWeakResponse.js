import { handMetrics } from "../core/hand.js";

function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Exact sequence: 1♦ – X – Pass – 1♥ – Pass – ?
 * Original doubler's rebid after a weak response.
 * Source HP/STP ambiguity for Pass and support bids is not silently resolved.
 */
export function evaluateDoublerRebidAfterWeakResponse({ openingSuit, responseSuit, hand, stp = null, stoppers = {} }) {
  if (openingSuit !== "D" || responseSuit !== "H") {
    return { status: "unsupported_sequence", candidates: [],
      message: "Only exact source sequence 1♦–X–Pass–1♥–Pass–? is implemented." };
  }
  const m = handMetrics(hand);
  const actions = [];

  // Pass is source-described as 12–16 HP/STP; which measure governs is unclear.
  if ((m.hp >= 12 && m.hp <= 16) || (stp !== null && stp >= 12 && stp <= 16)) {
    actions.push(candidate("Pass", "manual_review", "COMP_DOUBLER_PASS_WEAK_RESPONSE",
      "Source gives 12–16 HP/STP; the governing measure is ambiguous and retained for manual review.", { hp: m.hp, stp }));
  }

  if (m.lengths.S >= 5 && m.hp >= 17) actions.push(candidate("1♠", "candidate", "COMP_DOUBLER_1S_STRONG",
    "Source: 5+ spades and 17+ HP.", { hp: m.hp, spades: m.lengths.S }));
  if (m.balanced && m.hp >= 18 && m.hp <= 20) {
    if (stoppers.D === true) actions.push(candidate("1NT", "candidate", "COMP_DOUBLER_1NT_18_20",
      "Source: balanced, diamond stopper, 18–20 HP.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("1NT", "manual_review", "COMP_DOUBLER_1NT_18_20",
      "HP and shape fit; diamond stopper has not been supplied.", { hp: m.hp, stopperRequired: "D" }));
  }
  if (m.lengths.C >= 5 && m.hp >= 17) actions.push(candidate("2♣", "candidate", "COMP_DOUBLER_2C_STRONG",
    "Source: 5+ clubs and 17+ HP.", { hp: m.hp, clubs: m.lengths.C }));

  if (m.lengths.H >= 4 && stp !== null && stp >= 17 && stp <= 19) actions.push(candidate("2♥", "candidate", "COMP_DOUBLER_2H_SUPPORT_17_19",
    "Source: 4+ heart support and 17–19 STP.", { hearts: m.lengths.H, stp }));
  else if (m.lengths.H >= 4 && stp === null) actions.push(candidate("2♥", "manual_review", "COMP_DOUBLER_2H_SUPPORT_17_19",
    "4+ heart support; STP needed to verify the 17–19 range.", { hearts: m.lengths.H, requiredStp: "17–19" }));

  if (m.balanced && m.hp >= 21 && m.hp <= 23) {
    if (stoppers.D === true) actions.push(candidate("2NT", "candidate", "COMP_DOUBLER_2NT_21_23",
      "Source: balanced, diamond stopper, 21–23 HP.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("2NT", "manual_review", "COMP_DOUBLER_2NT_21_23",
      "HP and shape fit; diamond stopper has not been supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.lengths.H >= 4 && stp !== null && stp >= 20 && stp <= 21) actions.push(candidate("3♥", "candidate", "COMP_DOUBLER_3H_SUPPORT_20_21",
    "Source: 4+ heart support and 20–21 STP.", { hearts: m.lengths.H, stp }));
  else if (m.lengths.H >= 4 && stp === null) actions.push(candidate("3♥", "manual_review", "COMP_DOUBLER_3H_SUPPORT_20_21",
    "4+ heart support; STP needed to verify the 20–21 range.", { hearts: m.lengths.H, requiredStp: "20–21" }));

  if (m.lengths.H >= 4 && stp !== null && stp >= 22) actions.push(candidate("4♥", "candidate", "COMP_DOUBLER_4H_SUPPORT_22_PLUS",
    "Source: 4+ heart support and 22+ STP.", { hearts: m.lengths.H, stp }));
  else if (m.lengths.H >= 4 && stp === null) actions.push(candidate("4♥", "manual_review", "COMP_DOUBLER_4H_SUPPORT_22_PLUS",
    "4+ heart support; STP needed to verify 22+ range.", { hearts: m.lengths.H, requiredStp: "22+" }));

  return { sequence: "1♦–X–Pass–1♥–Pass–?", handMetrics: m, stp, candidates: actions };
}
