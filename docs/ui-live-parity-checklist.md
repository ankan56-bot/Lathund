# Live trainer parity and completion checklist

Status: implementation work in progress. This document defines what must be verified before the live trainer is called complete.

## Source and boundary

- Reference UI: `Bud/Budtraning.html` on the legacy Bud repository.
- New bidding authority: Lathund's public engine facade.
- The legacy Bud repository is reference-only. Do not modify it and do not call its legacy bidding logic as a fallback.
- The live trainer must preserve the reference trainer's user-facing features while keeping UI/session state separate from engine decisions.

## Required feature parity

- [ ] Responsive table and seat layout, including North top, East right, South bottom, West left; usable on iPad and phone.
- [ ] Deal generation, dealer/seat selection, hand display, auction history, legal human bidding, pass handling, and computer bidding.
- [ ] Training mode/theme selection and the corresponding deal constraints.
- [ ] Hand analysis: HP/HTP where applicable, shape/distribution, suit lengths, and explanatory analysis.
- [ ] DDS integration: run after bidding, show contract/trick results and the contract matrix, with clear unavailable/error states.
- [ ] End-of-auction view: reveal all hands, final contract, analysis and DDS output.
- [ ] Existing trainer controls and session flow from the reference UI, including restart/new deal and visibility controls where present.
- [ ] Manual-review state for sequences the new engine does not cover; never silently substitute legacy decisions.

## Completion gates

- [ ] Inventory every interactive control and analysis/DDS entry point in the reference UI and map it to a live implementation.
- [ ] Verify all imports and engine input/output contracts against the actual modules.
- [ ] Add automated tests for the UI adapter, legal bidding/pass flow, mode propagation, hand analysis, DDS success/failure, and manual-review behavior.
- [ ] Run the repository test suite and browser smoke tests at desktop and mobile widths.
- [ ] Confirm the published entry point loads all required assets and that no legacy bidding engine is invoked.
- [ ] Only then mark the trainer complete or merge/deploy it.

## Known incomplete state

The current `ui-live/index.html` is a prototype. It does not yet provide full feature parity, DDS, complete hand-analysis presentation, full training/theme behavior, or verified browser/test coverage. Do not present it as a finished trainer.
