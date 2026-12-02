# UI integration v1 — audit and boundary

## Source UI

The legacy trainer is in `ankan56-bot/Budtr-ning`, default branch `main`, in a single `index.html` (about 46 KB). It contains one large inline script (about 38 KB) and the CSS. The script mixes UI rendering/event handlers with deal generation, auction progression, legality checks, local storage, room synchronization, and a legacy bidding function.

The legacy repository is reference-only. Do not write to it, and do not copy its bidding engine into this project.

## Integration strategy

Build a separate test UI in this repository, on branch `work/ui-integration-v1`, using the legacy UI's visual structure and interaction patterns while wiring all computer bids to the new engine.

1. Extract/recreate presentation components (table, seats, hand display, auction, bid controls, theme/seat selection) without importing legacy decision logic.
2. Keep deal/session state and UI rendering separate from bidding decisions.
3. Add a narrow adapter that calls the public engine facade from `src/engine/engine.js` / `src/engine/chooseBid.js`. Do not duplicate rules or inspect internal modules from UI code.
4. If the engine cannot produce a supported decision for a context, display a clear manual-review/unsupported state; never fall back to the legacy engine.
5. Keep test UI isolated from production and old repo. Do not merge this branch or alter `main` without explicit approval.

## Current API boundary to verify

The public facade currently exports `handMetrics`, `auctionState`, `activeModule`, and `chooseBid`. Before connecting UI actions, verify the exact `chooseBid` input/output contract and auction-state representation from source and tests. The UI adapter must be based on that contract, not assumptions.

## First integration milestone

A browser-loadable test screen with:
- North at top, East right, South bottom, West left;
- a deal/seat display, auction history, and bid entry;
- an engine-backed “computer bid” action;
- an explicit unsupported/manual-review presentation;
- a test proving the UI adapter calls the new engine and never invokes legacy decision code.

## Audit finding / caution

The legacy single-file script is not a separable UI-only bundle: decision logic, deal state, event handling, and rendering are interleaved. A blind copy-and-delete of “the engine” would be error-prone and could leave hidden legacy bidding behavior. Rebuild the boundary intentionally while preserving the visible UI design and interaction patterns.