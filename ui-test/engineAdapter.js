import { chooseBid } from "../src/engine/engine.js";
import { handMetrics } from "../src/core/hand.js";
import { parseCall } from "../src/core/bids.js";

const RANKS = "23456789TJQKA";
const SUITS = ["C", "D", "H", "S"];

export function parseHand(raw) {
  const hand = Object.fromEntries(SUITS.map(suit => [suit, []]));
  const seen = new Set();
  for (const line of String(raw).split(/[\\n;]+/).map(x => x.trim()).filter(Boolean)) {
    const match = line.match(/^([CDHS])\\s*:\\s*(.*)$/i);
    if (!match) throw new Error(`Invalid hand row "${line}". Expected C:AK4, D:Q72, H:KJ83, or S:Q96.`);
    const suit = match[1].toUpperCase();
    const ranks = match[2].replace(/[\\s,.-]/g, "").toUpperCase();
    if ([...ranks].some(rank => !RANKS.includes(rank))) throw new Error(`Invalid rank in ${suit}; use 2–9,T,J,Q,K,A.`);
    for (const rank of ranks) {
      const card = suit + rank;
      if (seen.has(card)) throw new Error(`Duplicate card: ${card}.`);
      seen.add(card);
      hand[suit].push(rank);
    }
  }
  const count = SUITS.reduce((sum, suit) => sum + hand[suit].length, 0);
  if (count !== 13) throw new Error(`A hand must contain 13 cards; got ${count}.`);
  return hand;
}

export function parseAuction(raw) {
  if (!String(raw).trim()) return [];
  return String(raw).split(/[\\s,;]+/).filter(Boolean).map(token => {
    const normalized = token.toUpperCase()
      .replace(/♣/g, "C").replace(/♦/g, "D").replace(/♥/g, "H").replace(/♠/g, "S");
    return parseCall(normalized);
  });
}

export function getBidDecision({ hand, auction = [], dealer = "N", seat = null }) {
  const stateSeat = ["N", "E", "S", "W"][((["N", "E", "S", "W"].indexOf(dealer) + auction.length) % 4)];
  const actor = seat || stateSeat;
  if (actor !== stateSeat) throw new Error(`It is ${stateSeat}'s turn, not ${actor}'s.`);
  const metrics = handMetrics(hand);
  const result = chooseBid({ hand, auction, dealer, seat: actor });
  return { ...result, handMetrics: metrics };
}
