import { handMetrics } from "../core/hand.js";

function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Exact source sequence: 1♦ – 1♥ – Pass – 1♠ – Pass – ?
 * This is opener's rebid. No sequence rotations.
 * STP and stopper status are explicit inputs; no custom calculations are inferred.
 */
export function evaluateOpenerRebidAfterNewSuit({ hand, stp = null, stoppers = {} }) {
  const m = handMetrics(hand);
  const actions = [];

  if (m.hp >= 10 && m.hp <= 13) {
    if (stoppers.D === true) actions.push(candidate("1NT", "candidate", "COMP_OPENER_REBID_1NT",
      "Source: 10–13 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("1NT", "manual_review", "COMP_OPENER_REBID_1NT",
      "10–13 HP range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.lengths.C >= 4 && m.hp >= 10 && m.hp <= 16) actions.push(candidate("2♣", "candidate", "COMP_OPENER_REBID_2C",
    "Source: 4+ clubs, 10–16 HP.", { hp: m.hp, clubs: m.lengths.C }));

  if (m.hp >= 14 && m.hp <= 16) actions.push(candidate("2♦", "candidate", "COMP_OPENER_REBID_CUE_2D",
    "Source: 14–16 HP, forcing rebid.", { hp: m.hp, forcing: true }));

  if (m.lengths.H >= 6 && m.hp >= 11 && m.hp <= 13) actions.push(candidate("2♥", "candidate", "COMP_OPENER_REBID_6H_WEAK",
    "Source: 6 hearts, 11–13 HP.", { hp: m.hp, hearts: m.lengths.H }));

  if (m.lengths.S >= 3 && stp !== null && stp >= 11 && stp <= 13) actions.push(candidate("2♠", "candidate", "COMP_OPENER_REBID_SUPPORT_2S",
    "Source: 3+ spade support, 11–13 STP.", { support: m.lengths.S, stp }));
  else if (m.lengths.S >= 3 && stp === null) actions.push(candidate("2♠", "manual_review", "COMP_OPENER_REBID_SUPPORT_2S",
    "3+ spade support; STP required to verify 11–13 range.", { support: m.lengths.S, requiredStp: "11–13" }));

  if (m.hp >= 14 && m.hp <= 16) {
    if (stoppers.D === true) actions.push(candidate("2NT", "candidate", "COMP_OPENER_REBID_2NT",
      "Source: 14–16 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("2NT", "manual_review", "COMP_OPENER_REBID_2NT",
      "14–16 HP range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.lengths.H >= 6 && m.hp >= 14 && m.hp <= 16) actions.push(candidate("3♥", "candidate", "COMP_OPENER_REBID_6H_INVITATIONAL",
    "Source: 6 hearts, 14–16 HP.", { hp: m.hp, hearts: m.lengths.H }));

  if (m.lengths.S >= 3 && stp !== null && stp >= 14 && stp <= 15) actions.push(candidate("3♠", "candidate", "COMP_OPENER_REBID_SUPPORT_3S",
    "Source: 3+ spade support, 14–15 STP.", { support: m.lengths.S, stp }));
  else if (m.lengths.S >= 3 && stp === null) actions.push(candidate("3♠", "manual_review", "COMP_OPENER_REBID_SUPPORT_3S",
    "3+ spade support; STP required to verify 14–15 range.", { support: m.lengths.S, requiredStp: "14–15" }));

  if (m.lengths.S >= 3 && stp !== null && stp >= 16) actions.push(candidate("4♠", "candidate", "COMP_OPENER_REBID_GAME_4S",
    "Source: 3+ spade support, 16+ STP.", { support: m.lengths.S, stp }));
  else if (m.lengths.S >= 3 && stp === null) actions.push(candidate("4♠", "manual_review", "COMP_OPENER_REBID_GAME_4S",
    "3+ spade support; STP required to verify 16+ threshold.", { support: m.lengths.S, requiredStp: "16+" }));

  return { sequence: "1♦–1♥–Pass–1♠–Pass–?", handMetrics: m, stp, candidates: actions,
    excluded: [{ action: "4♣/4♦", reason: "Splinter is disabled in project V1." }] };
}
