export const SUITS = ["C", "D", "H", "S"];
const HCP = { A: 4, K: 3, Q: 2, J: 1 };
const VALID_RANKS = new Set(["2","3","4","5","6","7","8","9","10","T","J","Q","K","A"]);

export function handMetrics(hand) {
  if (!hand || typeof hand !== "object") throw new Error("hand must be an object containing C, D, H and S arrays");
  const suits = Object.fromEntries(SUITS.map(s => [s, hand[s] ?? []]));
  for (const suit of SUITS) {
    if (!Array.isArray(suits[suit])) throw new Error(`Suit ${suit} must be an array`);
    if (suits[suit].some(rank => !VALID_RANKS.has(String(rank)))) throw new Error(`Invalid rank in suit ${suit}`);
    if (new Set(suits[suit].map(rank => String(rank) === "10" ? "T" : String(rank))).size !== suits[suit].length) throw new Error(`Duplicate rank in suit ${suit}`);
  }
  const totalCards = SUITS.reduce((sum, s) => sum + suits[s].length, 0);
  if (totalCards !== 13) throw new Error(`A complete hand must contain 13 cards; got ${totalCards}`);
  const lengths = Object.fromEntries(SUITS.map(s => [s, suits[s].length]));
  const hp = SUITS.reduce((sum, s) => sum + suits[s].reduce((n, rank) => n + (HCP[String(rank)] ?? 0), 0), 0);
  const sorted = Object.values(lengths).sort((a,b) => b-a).join(",");
  const balanced = ["4,3,3,3", "4,4,3,2", "5,3,3,2"].includes(sorted);
  return { suits, lengths, hp, balanced, totalCards };
}

export function hasFiveFiveInLowestUnbid(hand, openedSuit) {
  const metrics = handMetrics(hand);
  const unbid = SUITS.filter(s => s !== openedSuit).sort((a,b) => SUITS.indexOf(a)-SUITS.indexOf(b));
  const lowestTwo = unbid.slice(0,2);
  return lowestTwo.every(s => metrics.lengths[s] >= 5) ? lowestTwo : null;
}
