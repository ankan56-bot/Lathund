export const SUITS = ["C", "D", "H", "S"];
const HCP = { A: 4, K: 3, Q: 2, J: 1 };

export function handMetrics(hand) {
  const suits = Object.fromEntries(SUITS.map(s => [s, hand[s] ?? []]));
  const lengths = Object.fromEntries(SUITS.map(s => [s, suits[s].length]));
  const hp = SUITS.reduce((sum, s) => sum + suits[s].reduce((n, rank) => n + (HCP[rank] ?? 0), 0), 0);
  const balanced = [4, 3, 3, 3].some(pattern => {
    const sorted = Object.values(lengths).sort((a,b) => b-a);
    return sorted.join(",") === pattern.toString();
  }) || [4,4,3,2].join(",") === Object.values(lengths).sort((a,b)=>b-a).join(",")
    || [5,3,3,2].join(",") === Object.values(lengths).sort((a,b)=>b-a).join(",");
  return { suits, lengths, hp, balanced };
}

export function hasFiveFiveInLowestUnbid(hand, openedSuit) {
  const metrics = handMetrics(hand);
  const unbid = SUITS.filter(s => s !== openedSuit);
  const sortedUnbid = unbid.sort((a,b) => SUITS.indexOf(a)-SUITS.indexOf(b));
  const lowestTwo = sortedUnbid.slice(0,2);
  return lowestTwo.every(s => metrics.lengths[s] >= 5) ? lowestTwo : null;
}
