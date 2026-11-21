import { SUITS, handMetrics, hasFiveFiveInLowestUnbid } from "../core/hand.js";

const suitRank = { C: 1, D: 2, H: 3, S: 4 };
const suitSymbols = { C: "♣", D: "♦", H: "♥", S: "♠" };

function bid(level, suit) { return `${level}${suitSymbols[suit]}`; }
function candidate(action, status, ruleId, reason, details = {}) {
  return { action, status, ruleId, reason, details };
}

/**
 * Evaluates the direct action after an opponent opens 1 of a suit.
 * Stopper status is intentionally supplied as explicit input: no undocumented
 * stopper heuristic is used to activate 1NT.
 *
 * input: { openingSuit, hand, stoppers?: {C:boolean,D:boolean,H:boolean,S:boolean} }
 */
export function evaluateDirectOvercalls({ openingSuit, hand, stoppers = {} }) {
  if (!SUITS.includes(openingSuit)) throw new Error("openingSuit must be C, D, H or S");
  const m = handMetrics(hand);
  const actions = [];
  const unbid = SUITS.filter(s => s !== openingSuit);

  // Pass is always a legal candidate; this module does not yet select one action.
  actions.push(candidate("Pass", "candidate", "COMP_PASS", "Pass remains available."));

  // Natural one-level overcalls: 10–16 HP, 5+ cards.
  for (const suit of unbid) {
    if (suitRank[suit] > suitRank[openingSuit] && m.lengths[suit] >= 5 && m.hp >= 10 && m.hp <= 16) {
      actions.push(candidate(bid(1,suit), "candidate", "COMP_OVERCALL_1LEVEL",
        "Natural one-level overcall: source range 10–16 HP and 5+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit] }));
    }
  }

  // Natural non-jump two-level overcalls when the exact auction allows the bid.
  // The current direct-opening matrix has these only in the legal non-jump cases.
  for (const suit of unbid) {
    const isLegalTwoLevelNonJump = suitRank[suit] < suitRank[openingSuit] && openingSuit !== "C"
      ? false
      : (openingSuit === "C" && suit === "D") || (openingSuit === "D" && suit === "C");
    if (isLegalTwoLevelNonJump && m.lengths[suit] >= 6 && m.hp >= 10 && m.hp <= 16) {
      actions.push(candidate(bid(2,suit), "candidate", "COMP_OVERCALL_2LEVEL_NONJUMP",
        "Natural non-jump two-level overcall: 10–16 HP, normally 6+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit] }));
    }
  }

  // Jump overcalls: 6-card suit, 6–10 HP. Only legal jumps are considered.
  for (const suit of unbid) {
    const targetLevel = suitRank[suit] > suitRank[openingSuit] ? 1 : 2;
    const jumpLevel = targetLevel === 1 ? 2 : 3;
    if (m.lengths[suit] >= 6 && m.hp >= 6 && m.hp <= 10) {
      const action = bid(jumpLevel, suit);
      actions.push(candidate(action, "candidate", "COMP_JUMP_OVERCALL",
        "Jump overcall source range: 6–10 HP and 6+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit], level: jumpLevel }));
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

  // Direct takeout double: distributional source branch.
  const standardUd = m.hp >= 12 && unbid.every(s => m.lengths[s] >= 3) && m.lengths[openingSuit] <= 2;
  if (standardUd) {
    actions.push(candidate("X", "candidate", "COMP_TAKEOUT_DOUBLE_STANDARD",
      "Source distributional takeout double: 12+ HP, 3+ in each unbid suit, normally 0–2 in opener's suit.",
      { hp: m.hp, lengths: m.lengths }));
  }

  // Strong alternative is source-defined but has an unresolved balanced-hand exception.
  if (m.hp >= 17 && !standardUd) {
    const status = m.balanced && m.hp === 17 ? "manual_review" : "candidate";
    actions.push(candidate("X", status, "COMP_TAKEOUT_DOUBLE_STRONG",
      status === "manual_review"
        ? "17 HP balanced falls into an unresolved source ambiguity (18+ if balanced); keep manual."
        : "Strong takeout-double alternative: 17+ HP regardless of shape; source ambiguity retained.",
      { hp: m.hp, balanced: m.balanced }));
  }

  // Two-suited conventional actions remain unactivated pending exact definition.
  const cueSuit = openingSuit;
  if (m.hp >= 0 && unbid.length >= 2) {
    const fiveFive = hasFiveFiveInLowestUnbid(hand, openingSuit);
    if (fiveFive) {
      actions.push(candidate(bid(2, cueSuit), "manual_review", "COMP_CUEBID_5_5",
        "5–5 two-suited source action detected; exact suit pair/strength definition not yet validated.",
        { fiveFiveSuits: fiveFive }));
    }
  }

  return { openingSuit, handMetrics: m, candidates: actions };
}
