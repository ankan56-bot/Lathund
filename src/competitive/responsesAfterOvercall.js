import { handMetrics } from "../core/hand.js";

function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Exact source context only: opponents open 1♦, partner overcalls 1♥,
 * fourth hand passes, and responder acts.
 * STP is supplied by the caller; this module does not invent trump-point math.
 */
export function evaluateResponseToDirectOvercall({ openingSuit, overcallSuit, hand, stp = null, stoppers = {} }) {
  if (openingSuit !== "D" || overcallSuit !== "H") {
    return { status: "unsupported_sequence", candidates: [], message: "Only exact source sequence 1♦–1♥–Pass–? is implemented." };
  }
  const m = handMetrics(hand);
  const support = m.lengths[overcallSuit];
  const actions = [];

  const passByHp = m.hp <= 8;
  const passByStp = stp !== null && stp <= 8;
  if (passByHp && passByStp) actions.push(candidate("Pass", "candidate", "COMP_RESP_PASS_WEAK",
    "Both HP and supplied STP are within the source weak-pass range 0–8.", { hp: m.hp, stp }));
  else if (passByHp || passByStp || stp === null) actions.push(candidate("Pass", "manual_review", "COMP_RESP_PASS_WEAK",
    "Source range is 0–8 HP/STP, but the metrics disagree or STP is missing; retain Pass for manual review instead of dropping it.", { hp: m.hp, stp, requiredStp: "0–8" }));

  if (m.lengths.S >= 5 && m.hp >= 9) actions.push(candidate("1♠", "candidate", "COMP_RESP_NEW_SUIT_1LEVEL",
    "Source: 5+ spades and 9+ HP.", { hp: m.hp, suitLength: m.lengths.S }));

  if (m.hp >= 9 && m.hp <= 12) {
    if (stoppers.D === true) actions.push(candidate("1NT", "candidate", "COMP_RESP_1NT_STOPPER",
      "Source: 9–12 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("1NT", "manual_review", "COMP_RESP_1NT_STOPPER",
      "Strength range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.lengths.C >= 5 && m.hp >= 10) actions.push(candidate("2♣", "candidate", "COMP_RESP_NEW_SUIT_2LEVEL",
    "Source: 5+ clubs and 10+ HP.", { hp: m.hp, suitLength: m.lengths.C }));

  if (m.hp >= 10) actions.push(candidate("2♦", "candidate", "COMP_RESP_CUEBID_FORCING",
    "Source: forcing cue-bid, 10+ HP.", { hp: m.hp, forcing: true }));

  if (support >= 3 && stp !== null && stp >= 6 && stp <= 10) actions.push(candidate("2♥", "candidate", "COMP_RESP_RAISE_WEAK",
    "Source: 3+ heart support and 6–10 STP.", { support, stp }));
  else if (support >= 3 && stp === null) actions.push(candidate("2♥", "manual_review", "COMP_RESP_RAISE_WEAK",
    "Support length met; STP must be supplied to verify source range 6–10.", { support, requiredStp: "6–10" }));

  if (stp !== null && stp >= 13) actions.push(candidate("2NT", "manual_review", "COMP_RESP_2NT",
    "Source lists 13+ STP, but this is not Stenberg under project rules; exact natural meaning needs approval.", { stp }));

  if (support >= 3 && stp !== null && stp >= 11 && stp <= 12) actions.push(candidate("3♥", "candidate", "COMP_RESP_RAISE_INVITATIONAL",
    "Source: 3+ heart support and 11–12 STP.", { support, stp }));
  else if (support >= 3 && stp === null) actions.push(candidate("3♥", "manual_review", "COMP_RESP_RAISE_INVITATIONAL",
    "Support length met; STP must be supplied to verify source range 11–12.", { support, requiredStp: "11–12" }));

  if (m.hp >= 13 && m.hp <= 16) {
    if (stoppers.D === true) actions.push(candidate("3NT", "candidate", "COMP_RESP_3NT_STOPPER",
      "Source: 13–16 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("3NT", "manual_review", "COMP_RESP_3NT_STOPPER",
      "Strength range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  actions.push(candidate("4♥", "manual_review", "COMP_RESP_GAME_SIGNOFF",
    "Source labels 4♥ sign-off but gives no explicit hand/support threshold in this exact table.", { support }));

  return { sequence: "1♦–1♥–Pass–?", handMetrics: m, support, stp, candidates: actions };
}
