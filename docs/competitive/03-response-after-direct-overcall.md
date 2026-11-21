# Response after direct overcall — first executable exact sequence

Implemented only the exact source example: **1♦ – 1♥ – Pass – ?**.

## Executable candidates
- Pass: source range 0–8 HP/STP. When STP is not supplied, pass is MANUAL_REVIEW rather than assumed from HP alone.
- 1♠: 5+ spades, 9+ HP.
- 1NT: 9–12 HP and diamond stopper. Stopper is explicit input; missing is manual.
- 2♣: 5+ clubs, 10+ HP.
- 2♦: forcing cue-bid, 10+ HP.
- 2♥: 3+ support, 6–10 STP.
- 3♥: 3+ support, 11–12 STP.
- 3NT: 13–16 HP and diamond stopper.
- 4♥: source says sign-off but gives no threshold in this table, so manual only.

## Non-activation
- 2NT is source-listed as 13+ STP but is **manual review**. It is not treated as Stenberg; project restriction says Stenberg is only the direct response to a 1-suit opening.
- STP is input from outside; no trump-point calculation is invented.
- No color rotations or other overcall sequences are generated.
- Candidate engine does not select one bid.
