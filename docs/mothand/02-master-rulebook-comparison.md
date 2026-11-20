# Source-to-master-rulebook comparison: Chapters 8–9

**Comparison target:** Korrigerad Masterregelbok Nordisk Standard v11 (Library copy reviewed on 2026-11-20).  
**Source:** Lathund – Nya Bridgeskolan, chapters 8–9.  
**Purpose:** Compare; do not change the existing master rulebook or the locked OSTÖRD rules.

## 1. Current master-rulebook module status

The master rulebook v11 specifies:
- Chapter 8 STÖRD: structured module/requirements, but V1 uses manual control/module switching; no automatic bidding logic.
- Chapter 9 MOTHAND: separate module/requirements; V1 uses manual control/module switching; no automatic bidding logic.
- Every legal bid must be generated and given a defined outcome. System bids get their own rule rows; other legal bids are marked SYSTEMMÄSSIGT OTILLÅTET with a reason.
- Exact sequence expansions are required before automatic bid production.
- The master rulebook's current policy requires the automatic engine to use 6+ cards for suit candidates; 5-card quality may only be HUMAN_OVERRIDE if the rule allows.
- Splinter is preserved as future data but DISABLED in V1.
- 4NT is the project's settled ace/key-card ask and never natural. Source examples of unusual 4NT are not activated.
- Stenberg 2NT is only the direct response to an opening 1-suit bid. Do not generalize Stenberg semantics to other sequences.

## 2. Chapter 9 source areas compared

| Lathund source area | Master-rulebook status | Next action |
|---|---|---|
| Direct suit overcall, 1-level / 2-level | Summary exists with 10–16 HP; 5+ / normally 6+ | Keep source examples; exact sequences |
| 1NT overcall, stopper | Summary exists 15–17 with stopper | Exact sequence and stopper validation |
| Takeout double | Summary exists 12+ correct shape or 17+ | Review all distribution conditions |
| Jump overcalls | Source detail available | Compare exact levels and automatic length filter |
| Two-suited overcalls | Source examples available | Verify exact suit combinations/auction legality |
| Defense against opponents' weak openings (MOTHAND) | Source p.42 is separate from the master-rulebook STÖRD weak-opening-interference module | Review the MOTHAND 2NT and suit-overcall rules independently; never merge the contexts |
| Responses after overcall | Lathund examples extracted | Sequence-by-sequence expansion |
| Responses after UD | Examples extracted | Match exact opener/partner roles and forcing status |
| Responsive D | Source-only extraction | Confirm activation conditions and double type |
| Lead-directing D | Source-only extraction | Exact doubled bid must not show the doubled suit |
| Lightner D | Source-only extraction | Slam-only context; separate from lead-directing D |
| Balancing | Source-only extraction | Use distinct position and reduced ranges |
| Unusual 2NT/4NT | Source-only extraction | Review conflict with settled 4NT rule; do not activate |
| Law and sacrifice | Source guidelines | Not automatic bidding permission; requires policy |

### Context distinction: weak openings\nThe Lathund chapter 9 MOTHAND examples (opponents open weak; our side overcalls) include natural 2NT with 15–17 (18) HP and a stopper, plus suit overcalls. The Masterregelbok chapter 6 STÖRD section concerns our side having opened weak and opponents intervening; its 2NT convention is a different sequence and is MANUELL KONTROLL in V1. These are not the same rule or auction context.\n\n## 3. Chapter 8 source-to-master comparison

Chapter 8 source examples are extracted into docs/stord/01-lathund-source-inventory.md. The master-rulebook currently leaves STÖRD as manual/module switching in V1. Therefore:
- Do not implement or change existing STÖRD rules while this comparison is being made.
- Reuse OSTÖRD sequences where the master rulebook explicitly says to do so, but only with the correct STÖRD context and sequence.
- The source says after opponents double following a one-over-one, bidding is principally as in undisturbed bidding, with opener allowed to pass because responder gets another chance. This is a source note, not an authorization to alter OSTÖRD.
- Opponent interference after two-over-one, trump support, Stenberg, 1NT and redouble are separate contexts.
- Forcing-pass situations after opponents bid above game must be kept as a distinct state.
- Lebensohl after interference over 1NT is a separate submodule.
- Opponents' double of 1NT, redouble, and penalty doubles after redouble are separate sequences.

## 4. Explicit conflicts / safeguards

### 4NT
The Lathund has unusual 4NT examples asking partner to choose between the minors / showing 5–5. The settled system says 4NT is always an ace/key-card ask and never natural. **No source unusual-4NT rule is activated**. These source examples remain a flagged conflict for sequence review.

### Stenberg label
The source labels a 2NT response in one sequence after an overcall as “Stenbergs 2NT.” The project's settled definition restricts Stenberg to the direct response to an opening 1-suit bid. Therefore the source label cannot be copied as semantics to other sequences; this must be sequence-checked.

### Automatic 5-card overcalls
The source uses 5-card minimum in some contexts. The master rulebook's automatic engine filter requires 6+ cards; 5-card versions may be HUMAN_OVERRIDE only where allowed. Source data remains distinct from automatic policy.

### Splinter
Source examples include splinter bids. Master status: future data retained, DISABLED in V1. These examples must not cause active splinter candidate generation.

### Module ownership
- Opponents opened; our side acts = MOTHAND.
- Our side opened; opponents intervene = STÖRD.
- Never activate both modules in the same auction.
- OSTÖRD is not to be modified.

## 5. Status labels to use in future work
- SOURCE_EXTRACTED: faithfully captured from the Lathund.
- MASTER_RULE_PRESENT: current master rulebook has a rule/summary.
- REUSABLE: can be reused without changing core rules.
- NEEDS_SEQUENCE_EXPANSION: exact legal auction and continuations not yet expanded.
- CONFLICT: source and settled project rule disagree or appear to disagree.
- MANUAL_V1: master rulebook explicitly leaves this for manual control.
- DISABLED_V1: preserved data but not eligible for automatic candidate generation.
- UNRESOLVED: evidence insufficient; do not guess.
