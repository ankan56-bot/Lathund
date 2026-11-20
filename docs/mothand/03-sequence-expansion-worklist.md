# Sequence-expansion worklist — MOTHAND

Status: source extraction exists; these are not yet activated bidding rules.

## Priority 1 — direct opponent opening and our first action
For every opening suit (1♣, 1♦, 1♥, 1♠), enumerate only legal candidate actions and validate:
- 1-level suit overcall: 10–16 HP, 5+ cards in source.
- 2-level suit overcall: 10–16 HP, normally 6+ cards in source.
- 1NT: 15–17 HP, balanced, stopper in opener's suit.
- Takeout double: source's 12+ distributional condition or 17+ strong condition.
- Pass.
- Direct cue-bid / 2NT two-suited actions, where legal and source-defined.
- Jump overcalls only where auction legality and source level/length are satisfied.

For each candidate record:
- exact auction and seat
- legality
- HP interval
- suit length
- distribution
- stopper
- bid meaning
- what it denies
- source page
- project/master status
- automatic/manual/disabled
- expected reason if rejected

## Priority 2 — response to partner's direct overcall
Start with one exact sequence from the source and fully expand its legal continuations. Do not color-rotate until that sequence is complete and checked.

Required branch types:
- Pass / weak hand
- new suit at lowest level
- raise with support
- invitational raise
- game raise
- NT with stopper
- cue-bid / forcing response
- slam-interest action, if source sequence defines it

## Priority 3 — takeout double
Expand:
- direct response by advancer
- pass with opener's suit and strong hand
- lowest-level suit response
- jump responses
- NT with stopper
- cue-bid
- doubler rebid after weak response
- repeated double
- doubler's partner cue-bid

## Priority 4 — specialized modules
- Responsive double
- Lead-directing double
- Lightner double
- Balancing
- Unusual 2NT / 4NT
- Competitive fit / Law / sacrifice

These remain separate module families; do not merge their triggers.

## Quality gate
No sequence may become executable until:
1. Every bid is legal.
2. All candidate bids are accounted for.
3. Positive and negative meanings are explicit.
4. Strength intervals are numeric (source approximate terms are reviewed).
5. Suit length, support, shape and stopper requirements are explicit.
6. Forcing status is explicit.
7. A priority/tie-break is defined or result is MANUAL.
8. Existing OSTÖRD is unchanged.
9. Any conflict with settled decisions is flagged.
10. A test hand and expected result exist.
