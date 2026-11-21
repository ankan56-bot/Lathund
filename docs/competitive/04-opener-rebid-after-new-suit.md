# Opener rebid after responder's new suit — exact sequence

Implemented exact context: **1♦ – 1♥ – Pass – 1♠ – Pass – ?**

| Rebid | Source condition |
|---|---|
| 1NT | Diamond stopper, 10–13 HP |
| 2♣ | 4+ clubs, 10–16 HP |
| 2♦ | 14–16 HP, forcing |
| 2♥ | 6 hearts, 11–13 HP |
| 2♠ | 3+ spade support, 11–13 STP |
| 2NT | Diamond stopper, 14–16 HP |
| 3♥ | 6 hearts, 14–16 HP |
| 3♠ | 3+ support, 14–15 STP |
| 4♠ | 3+ support, 16+ STP |

STP and stopper status are external inputs. Unknown stopper or STP leaves the relevant candidate MANUAL_REVIEW. Splinter 4♣/4♦ remains disabled. No suit rotations or alternative auction contexts are inferred.
