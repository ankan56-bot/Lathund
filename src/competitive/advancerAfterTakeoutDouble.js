import { handMetrics } from "../core/hand.js";

function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Exact sequence: opponent 1♦ – partner X – Pass – ?
 * Advancer's responses to partner's takeout double.
 * STP and stopper flags are explicit inputs; source ambiguities stay manual.
 */
export function evaluateAdvancerAfterTakeoutDouble({ openingSuit, hand, stp = null, stoppers = {} }) {
  if (openingSuit !== "D") return { status: "unsupported_sequence", candidates: [],
    message: "Only exact source sequence 1♦–X–Pass–? is implemented." };
  const m = handMetrics(hand);
  const actions = [];

  if (m.lengths.D >= 5 && m.hp >= 0) actions.push(candidate("Pass", "manual_review", "COMP_ADV_PASS_WITH_OPENER_SUIT",
    "Source allows pass only with a strong hand and 5+ diamonds; strength threshold is not specified.", { hp: m.hp, diamonds: m.lengths.D }));

  for (const suit of ["H","S"]) {
    if (m.lengths[suit] >= 4 && m.hp <= 9) actions.push(candidate(suit==="H"?"1♥":"1♠", "candidate", "COMP_ADV_1LEVEL_MAJOR",
      "Source: 4+ cards in major, 0–9 HP.", { hp: m.hp, length: m.lengths[suit] }));
  }
  if (m.lengths.C >= 4 && m.hp <= 9) actions.push(candidate("2♣", "candidate", "COMP_ADV_2C_WEAK",
    "Source: 4+ clubs, 0–9 HP.", { hp: m.hp, clubs: m.lengths.C }));

  if (m.hp >= 6 && m.hp <= 10) {
    if (stoppers.D === true) actions.push(candidate("1NT", "candidate", "COMP_ADV_1NT_STOPPER",
      "Source: 6–10 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("1NT", "manual_review", "COMP_ADV_1NT_STOPPER",
      "6–10 HP range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.hp >= 10) actions.push(candidate("2♦", "candidate", "COMP_ADV_CUEBID_FORCING",
    "Source: 10+ HP, forcing cue-bid.", { hp: m.hp, forcing: true }));

  for (const suit of ["H","S"]) {
    if (m.lengths[suit] >= 5 && stp !== null && stp >= 6 && stp <= 10) actions.push(candidate(suit==="H"?"2♥":"2♠", "candidate", "COMP_ADV_JUMP_MAJOR_WEAK",
      "Source: 5+ major, 6–10 STP.", { length: m.lengths[suit], stp }));
    else if (m.lengths[suit] >= 5 && stp === null) actions.push(candidate(suit==="H"?"2♥":"2♠", "manual_review", "COMP_ADV_JUMP_MAJOR_WEAK",
      "5+ major; STP needed to verify 6–10 range.", { length: m.lengths[suit], requiredStp: "6–10" }));
  }

  if (m.hp >= 11 && m.hp <= 12) {
    if (stoppers.D === true) actions.push(candidate("2NT", "candidate", "COMP_ADV_2NT_STOPPER",
      "Source: 11–12 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("2NT", "manual_review", "COMP_ADV_2NT_STOPPER",
      "11–12 HP range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  if (m.lengths.C >= 5 && stp !== null && stp >= 10 && stp <= 12) actions.push(candidate("3♣", "candidate", "COMP_ADV_3C_INVITATIONAL",
    "Source: 5+ clubs, 10–12 STP.", { clubs: m.lengths.C, stp }));
  else if (m.lengths.C >= 5 && stp === null) actions.push(candidate("3♣", "manual_review", "COMP_ADV_3C_INVITATIONAL",
    "5+ clubs; STP needed to verify 10–12 range.", { clubs: m.lengths.C, requiredStp: "10–12" }));

  for (const suit of ["H","S"]) {
    if (m.lengths[suit] >= 5 && stp !== null && stp >= 11 && stp <= 12) actions.push(candidate(suit==="H"?"3♥":"3♠", "candidate", "COMP_ADV_3LEVEL_MAJOR_INVITATIONAL",
      "Source: 5+ major, 11–12 STP.", { length: m.lengths[suit], stp }));
    else if (m.lengths[suit] >= 5 && stp === null) actions.push(candidate(suit==="H"?"3♥":"3♠", "manual_review", "COMP_ADV_3LEVEL_MAJOR_INVITATIONAL",
      "5+ major; STP needed to verify 11–12 range.", { length: m.lengths[suit], requiredStp: "11–12" }));
  }

  if (m.hp >= 13 && m.hp <= 16) {
    if (stoppers.D === true) actions.push(candidate("3NT", "candidate", "COMP_ADV_3NT_STOPPER",
      "Source: 13–16 HP and diamond stopper.", { hp: m.hp, stopper: "D" }));
    else if (stoppers.D !== false) actions.push(candidate("3NT", "manual_review", "COMP_ADV_3NT_STOPPER",
      "13–16 HP range met; diamond stopper not supplied.", { hp: m.hp, stopperRequired: "D" }));
  }

  for (const suit of ["H","S"]) {
    if (m.lengths[suit] >= 5 && m.hp >= 13 && m.hp <= 16) actions.push(candidate(suit==="H"?"4♥":"4♠", "candidate", "COMP_ADV_GAME_MAJOR",
      "Source: 5+ major, 13–16 HP.", { hp: m.hp, length: m.lengths[suit] }));
  }

  return { sequence: "1♦–X–Pass–?", handMetrics: m, stp, candidates: actions };
}
