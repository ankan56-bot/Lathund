import { SUITS, handMetrics, hasFiveFiveInLowestUnbid } from "../core/hand.js";

const suitRank = { C: 1, D: 2, H: 3, S: 4 };
const suitSymbols = { C: "♣", D: "♦", H: "♥", S: "♠" };

function bid(level, suit) { return `${level}${suitSymbols[suit]}`; }
function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Evaluates candidate actions after an opponent's 1-suit opening.
 * Stopper status is supplied explicitly; no undocumented stopper heuristic.
 * Input: { openingSuit, hand, stoppers?: {C:boolean,D:boolean,H:boolean,S:boolean} }
 */
export function evaluateDirectOvercalls({ openingSuit, hand, stoppers = {} }) {
  if (!SUITS.includes(openingSuit)) throw new Error("openingSuit must be C, D, H or S");
  const m = handMetrics(hand);
  const actions = [];
  const unbid = SUITS.filter(s => s !== openingSuit);
  actions.push(candidate("Pass", "candidate", "COMP_PASS", "Pass remains available."));

  // Natural one-level overcalls: only suits higher than the opening suit.
  for (const suit of unbid) {
    if (suitRank[suit] > suitRank[openingSuit] && m.lengths[suit] >= 5 && m.hp >= 10 && m.hp <= 16) {
      actions.push(candidate(bid(1,suit), "candidate", "COMP_OVERCALL_1LEVEL",
        "Natural one-level overcall: source range 10–16 HP and 5+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit] }));
    }
  }

  // The direct matrix identifies only 1♦–2♣ as a natural non-jump 2-level overcall.
  if (openingSuit === "D" && m.lengths.C >= 6 && m.hp >= 10 && m.hp <= 16) {
    actions.push(candidate("2♣", "candidate", "COMP_OVERCALL_2LEVEL_NONJUMP",
      "Natural non-jump 2♣ overcall over 1♦: 10–16 HP, normally 6+ clubs.",
      { hp: m.hp, suitLength: m.lengths.C }));
  }

  // Direct jump overcalls at 2-level. 2♣ over 1♦ is non-jump and excluded.
  for (const suit of unbid) {
    const isJumpAtTwo = !(openingSuit === "D" && suit === "C");
    if (isJumpAtTwo && m.lengths[suit] >= 6 && m.hp >= 6 && m.hp <= 10) {
      actions.push(candidate(bid(2,suit), "candidate", "COMP_JUMP_OVERCALL",
        "Jump overcall source range: 6–10 HP and 6+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit], level: 2 }));
    }
  }

  // Natural 1NT overcall: 15–17 balanced and stopper in opening suit.
  if (m.balanced && m.hp >= 15 && m.hp <= 17) {
    if (stoppers[openingSuit] === true) {
      actions.push(candidate("1NT", "candidate", "COMP_1NT_OVERCALL",
        "15–17 HP, balanced, and explicit stopper supplied.",
        { hp: m.hp, balanced: true, stopper: openingSuit }));
    } else if (stoppers[openingSuit] !== false) {
      actions.push(candidate("1NT", "manual_review", "COMP_1NT_OVERCALL",
        "Hand meets strength/shape; stopper status is not supplied and must be reviewed.",
        { hp: m.hp, balanced: true, stopperRequired: openingSuit }));
    }
  }

  // Distributional direct takeout double.
  const standardUd = m.hp >= 12 && m.hp <= 16 && unbid.every(s => m.lengths[s] >= 3) && m.lengths[openingSuit] <= 2;
  if (standardUd) {
    actions.push(candidate("X", "candidate", "COMP_TAKEOUT_DOUBLE_STANDARD",
      "Source distributional takeout double: 12+ HP, 3+ in each unbid suit, normally 0–2 in opener's suit.",
      { hp: m.hp, lengths: m.lengths }));
  }

  // Strong alternative. Balanced 17 remains manual because source has an unresolved 18+ exception.
  if (m.hp >= 17 && !standardUd) {
    const status = m.balanced && m.hp === 17 ? "manual_review" : "candidate";
    actions.push(candidate("X", status, "COMP_TAKEOUT_DOUBLE_STRONG",
      status === "manual_review"
        ? "Balanced 17 HP is unresolved in the source (18+ if balanced); keep manual."
        : "Strong takeout-double alternative: 17+ HP regardless of shape; source ambiguity retained.",
      { hp: m.hp, balanced: m.balanced }));
  }

  // Source-defined two-suited cue action remains non-executable pending exact definition.
  const fiveFive = hasFiveFiveInLowestUnbid(hand, openingSuit);
  if (fiveFive) {
    actions.push(candidate(bid(2, openingSuit), "manual_review", "COMP_CUEBID_5_5",
      "5–5 in the two lowest unbid suits detected; exact cue-bid meaning/requirements remain unvalidated.",
      { fiveFiveSuits: fiveFive }));
    actions.push(candidate("2NT", "manual_review", "COMP_UNUSUAL_2NT_5_5",
      "Source matrix: 5–5 in the two lowest unbid suits. Strength and exact context not validated; manual only.",
      { fiveFiveSuits: fiveFive }));
  }

  return { openingSuit, handMetrics: m, candidates: actions };
}
