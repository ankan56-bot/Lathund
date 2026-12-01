# Modular engine build map

## Hard architecture rule
No bidding logic belongs in a single engine file. `src/engine/engine.js` is a public facade only. Each sequence family is a separate module with its own tests and rule IDs.

## Layers
- `src/core/hand.js`: validated cards, HP, shape and balanced classification.
- `src/core/bids.js`: bid parsing, bid ordering and lowest legal bid.
- `src/core/auction.js`: auction state, turn order and permanent module routing.
- `src/modules/ostord/`: OSTÖRD v14 sequence nodes, one file per node family.
- `src/modules/stord/`: STÖRD v1.4 families A–N, one file per family/sequence family.
- `src/modules/mothand/`: separate future module; never conflated with STÖRD.
- `src/engine/chooseBid.js`: orchestration only; no rule tables.
- `src/simulation/`: seeded deals and simulation runners.
- `rules/active/`: normalized rule data with source references and status.
- `tests/`: core, module, sequence, boundary and simulation tests.

## Implemented vertical slice
- CORE hand validation and auction/bid primitives.
- OSTÖRD opening node: 1NT 15–17 balanced has absolute priority over a five-card major; 2NT 20–21 balanced; strong 2♣; natural one-level opening.
- Permanent routing to STÖRD after an opponent action following our opening.
- STÖRD family A first executable slice, with exact 1♥–(1♠) natural 2♣/2♦ priority over negative double and conservative fallback elsewhere.
- MOTHAND is detected but deliberately not implemented.

## Source discipline
STÖRD v1.4 sections 7.1, 8 and 14 govern its selection order and family A. In particular:
1. exact sequence rule;
2. previous force status;
3. defined convention/double/redouble;
4. approved natural candidates;
5. MÅLVAL;
6. sequence-specific tie-break;
7. natural fallback.

No universal priority between negative double, support and natural suit is invented. Family A NT ranges and support raises are not emitted until the exact sequence values are encoded. A missing sequence is logged/marked pending rather than silently treated as a completed system rule.

## Verification status
GitHub Actions has not reported a run for this branch's new commits. The new tests are committed but must not be described as passing until a Node 20+ `npm test` run is observed. Existing candidate-only competitive evaluators remain separate and unchanged.
