# STÖRD — after our weak/preemptive opening — project rule boundary

Status: **source/project-boundary documentation only; no evaluator activation**.

## Current Masterregelbok v13 project wording
The user's current Masterregelbok v13 states for the STÖRD module (inactive in V1):
- A double against a weak/preemptive opening is **penalty**, not takeout.
- A new suit follows the source requirement of 5+ cards and 15+ HP, forcing for one round; the automatic engine's general six-card gate applies. A 5-card version may only be considered as HUMAN_OVERRIDE if the exact sequence permits.
- 2NT convention from the source is 17+ STP, but it is manual-review in V1 and must not be called Stenberg.
- 3NT is a signoff.
- Splinter 19+ STP is preserved as future data but DISABLED in V1.

## Scope clarification\n\nThis file concerns **our side's weak opening followed by opponent interference (STÖRD)**. It is not defense against an opponent's weak opening (MOTHAND); those exact contexts are inventoried separately in `docs/mothand/19-mothand-weak-preempt-contexts.md`.\n\n## Important separation
This is **not** the same module as MOTHAND chapter 9's cataloged weak-2♥ defense example. The chapter-9 source example includes takeout double, natural overcalls and two-suited action. The Masterregelbok v13 STÖRD boundary says penalty double against weak opening. These contexts and source layers must not be merged.

Until the user explicitly resolves the module scope/source precedence for a specific auction:
- no weak-opening defense is automatically generated;
- do not use a takeout double from the chapter-9 source example as the active meaning of a double in the STÖRD weak-opening module;
- do not mechanically rotate the 2♥ chapter-9 example to 2♦ or 2♠;
- 2NT remains sequence-specific/manual, never global Stenberg;
- OSTÖRD remains untouched.

## Data needed before implementation
For each exact weak opening (2♦, 2♥, 2♠ and higher preempts), independently document:
1. exact auction and opening definition;
2. module identity (STÖRD vs MOTHAND);
3. exact source statement and source page;
4. project-rule version and status;
5. legal candidate actions;
6. HP/STP, suit length, shape, stopper, forcing status;
7. positive and negative hands;
8. precedence/conflict decision;
9. automatic/manual/disabled status.

This note deliberately does not resolve the source conflict or create executable rules.
