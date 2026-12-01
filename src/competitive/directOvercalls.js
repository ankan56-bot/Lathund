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

  // Two-level simple overcalls: suits below the opening suit are available only at level 2.
  // Masterregelbook v13: normally 6+ cards, 10–16 HP. The alternative 5-card/11+ branch
  // is kept manual because the exact length condition is not fully specified.
  for (const suit of unbid) {
    const baseLevel = suitRank[suit] > suitRank[openingSuit] ? 1 : 2;
    if (baseLevel === 2 && m.lengths[suit] >= 6 && m.hp >= 10 && m.hp <= 16) {
      actions.push(candidate(bid(2,suit), "candidate", "COMP_OVERCALL_2LEVEL_NONJUMP",
        "Natural simple 2-level overcall: 10–16 HP and normally 6+ cards.",
        { hp: m.hp, suitLength: m.lengths[suit], level: 2, jump: false }));
    } else if (baseLevel === 2 && m.lengths[suit] >= 5 && m.hp >= 11 && m.hp <= 16) {
      actions.push(candidate(bid(2,suit), "manual_review", "COMP_OVERCALL_2LEVEL_5CARD_ALTERNATIVE",
        "Source alternative at 11+ HP with 5-card suit lacks a fully explicit length boundary; manual only.",
        { hp: m.hp, suitLength: m.lengths[suit], level: 2, jump: false }));
    }
  }

  // Jump overcalls. Base natural level is 1 when the suit outranks opener's suit,
  // otherwise 2. Jump level requirements are 6 cards at level 2, 7 at level 3,
  // and 8 at level 4, with 6–10 HP. Generate exact legal candidate levels.
  for (const suit of unbid) {
    const baseLevel = suitRank[suit] > suitRank[openingSuit] ? 1 : 2;
    for (const level of [2,3,4]) {
      if (level <= baseLevel) continue;
      const requiredLength = level === 2 ? 6 : level === 3 ? 7 : 8;
      if (m.lengths[suit] >= requiredLength && m.hp >= 6 && m.hp <= 10) {
        const overlapsNatural = baseLevel === 1 && level === 2 && m.hp === 10 && m.lengths[suit] >= 5;
        const firstJumpLevel = baseLevel + 1;
        const overlapsLowerJump = level > firstJumpLevel;
        const status = overlapsNatural || overlapsLowerJump ? "manual_review" : "candidate";
        const reason = overlapsNatural
          ? "Jump overcall overlaps the natural one-level overcall at exactly 10 HP; source priority is unresolved."
          : overlapsLowerJump
            ? "This jump level overlaps a lower legal jump level for the same hand; source level-selection priority is unresolved."
            : `Jump overcall source range: 6–10 HP and ${requiredLength}+ cards at level ${level}.`;
        actions.push(candidate(bid(level,suit), status, "COMP_JUMP_OVERCALL", reason,
          { hp: m.hp, suitLength: m.lengths[suit], level, jump: true, overlap: overlapsNatural ? "NATURAL_1LEVEL" : overlapsLowerJump ? "LOWER_JUMP_LEVEL" : null }));
      }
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
