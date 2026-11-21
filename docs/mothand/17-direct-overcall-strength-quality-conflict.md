## M-17 — direct-overcall strength and suit-quality conflict

**Status: unresolved; evaluator candidates must not be interpreted as settled executable rules.**

Two project/source layers differ:

- Earlier settled Nordisk Standard decisions retrieved from project history: general simple overcall **12–17 HP**; special **1♥/1♠ = 10+ HP with a good 5+ suit**; two-level overcalls otherwise **12–17 HP**.
- Masterregelbok v13 sequence-closure table 186: one-level overcall **10–16 HP and 5+ cards**; two-level normally **6+ cards and 10–16 HP**; jump overcalls are 6–10 HP with level-based 6/7/8-card requirements.
- The project definition of **good suit** is: (a) at least two honors A/K/Q/J; or (b) at least one honor plus at least two of 10/9/8. This definition is exact and should not be replaced by a guessed honor count.

The branch's direct-overcall evaluator currently reflects the v13 numeric candidate ranges. The source/context conflict means this is a **candidate-analysis module**, not an activation decision.

Resolution requirements:
1. Determine whether v13 table 186 was intended to supersede the earlier NS-specific range or is a generic/lathund-normalized row.
2. Apply only the exact sequence-specific rule, not a global range.
3. For 1♥/1♠, explicitly test 10–11 HP and good-suit boundaries if the earlier rule remains.
4. For other 1-level suits and two-level simple overcalls, keep separate ranges.
5. No activation until the user rule hierarchy and exact source context are reconciled.
