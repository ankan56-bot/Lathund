# Dual engine foundation — OSTÖRD v14 + STÖRD v1

Source authority:
- OSTÖRD: `Bridgebudmotor_Masterregelbok_OSTORD_v14_alla_grenar_noll_manuella kopia.docx`, version 14.0.
- STÖRD: `Bridgebudmotor_Masterregelbok_STORD_v1_struktur 6 kopia.docx`, working version 1.4.

This branch starts the executable JSON-driven engine. The complete source documents remain the normative source; the JSON is a normalized executable subset and must not be mistaken for full rule coverage.

## Locked invariants implemented in the first slice
- Balanced 15–17 HP opens 1NT before any five-card-major consideration.
- Balanced 20–21 HP opens 2NT; strong opening follows the source thresholds.
- STÖRD activates only after our side opens and opponents intervene, and remains active.
- MOTHAND is a separate module and is not silently treated as STÖRD.
- The direct 1NT overcall after our suit opening is penalty double at 10+ HP.
- Initial negative-double and natural-new-suit rules are represented as data and executable candidates.
- The engine validates 13-card hands and auction bid order.
- Deterministic deal generation and an opening simulation harness are included.

## Important status
This is a first executable vertical slice, not yet full implementation of all 80 pages of OSTÖRD and all A–N STÖRD sequence families. Sequence nodes must be ported and tested family-by-family before full-deal bidding simulations can be interpreted as system-correct. MOTHAND remains outside scope.