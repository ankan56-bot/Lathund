# Isolated UI motor test

This is a parallel test surface in `work/ui-integration-v1`. It does not modify or depend on the legacy `Budtr-ning` repository and never calls its bidding logic.

## Current scope

- Responsive browser layout with a table-style seat view, hand entry, auction entry, and engine decision display.
- Computer decision is requested through the public facade at `src/engine/engine.js`.
- Engine errors and pending/manual-review rule IDs are surfaced; there is no legacy-engine fallback.

## Run

Serve the repository root with a static HTTP server that supports JavaScript ES modules and JSON modules, then open `/ui-test/`. Do not open via `file://`; browsers block module imports in that mode.

## Known prototype limits

This is the first adapter/UI milestone, not yet a full duplicate of the old trainer. It currently accepts one hand and an entered auction; it does not yet generate four-hand deals, run a complete human-vs-computer table, persist sessions, or synchronize rooms. The four-seat display is a visual orientation aid and only shows the entered hand at the selected seat.

The engine contract is currently `chooseBid({hand, auction, dealer, seat})`; the auction is a sequence of calls beginning with the dealer. Seat must match the next seat to act. Unsupported or incomplete sequence behavior remains visible rather than being silently filled by the old engine.
