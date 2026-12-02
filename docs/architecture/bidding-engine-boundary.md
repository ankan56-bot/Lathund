# Engine boundary and update policy

The bidding engine is kept separate from the live trainer UI so rule changes can be tested and updated without rewriting the interface.

## Current boundary

- Public entry point: `src/engine/engine.js`.
- Engine decision flow: `src/engine/chooseBid.js`.
- Shared bidding primitives: `src/core/` (auction legality, calls, hand metrics, points and fit).
- Rule families live under `src/modules/ostord/`, `src/modules/stord/`, and `src/modules/mothand/`.
- Live UI is a consumer of the engine; it must not contain bidding-rule logic or silently fall back to a legacy engine.

## Stable integration contract

The UI should call the facade, not import individual rule-family modules:

```js
import { chooseBid, handMetrics, auctionState, activeModule } from "../src/engine/engine.js";
```

A decision request supplies a hand, auction, dealer/seat and any explicit mode/context. The engine returns its decision and source/status. A gap or unsupported sequence must remain explicitly unassessed/manual-review; it must not be converted into a guessed natural bid.

Keep UI-specific rendering, interaction state, and styling outside `src/engine/`. Keep bidding rules and rule tests outside `ui-live/`.

## Safe update workflow

1. Change a rule module or shared core function.
2. Add/update focused tests for the exact sequence and boundary conditions.
3. Run the full `npm test` suite and inspect the CI result.
4. Only then change the UI if the public contract needs a deliberate, documented update.
5. Keep changes on the feature branch until the user approves promotion to the main/live branch.

## Future extraction

The current repository is already organized behind a public engine facade, but it is not yet a separately published npm package. When independent versioning is needed, move the engine and its tests into a workspace package (for example `packages/bidding-engine`) while preserving this facade contract. Do not copy the rules into the UI or maintain two diverging engine implementations.
