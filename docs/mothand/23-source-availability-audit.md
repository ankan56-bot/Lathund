# Source availability and extraction limits — current audit

Status: **documentation of evidence provenance**.

During this pass, the Library search for the original “Lathund – Nya Bridgeskolan” source chapters/PDF did not return the original source file. The accessible source was the user's Masterregelbook v13 text, plus existing branch catalogs and fixtures.

Therefore:
- New cross-checks in this pass are against **Masterregelbook v13** where explicitly stated.
- Existing Lathund page references in branch catalogs are inherited references; they were not re-opened against the original PDF during this pass.
- The new gap maps identify source retrieval needs rather than asserting source-derived meanings.
- If the original PDF is made available again, disputed and source-only contexts should be verified page-by-page before activation.
- Do not treat a fixture's source string/page reference as independent source verification.

## Evidence labels
- **RULEBOOK_V13_CHECKED** — directly compared with accessible Masterregelbook v13 text.
- **EXISTING_CATALOG_REFERENCE** — source/page reference inherited from existing project catalog; original not re-opened now.
- **SOURCE_NOT_AVAILABLE** — original source file not found in current Library search; no rule inference.
- **MANUAL/CONFLICT** — exact context exists but metric, threshold, scope or precedence unresolved.

This limitation does not affect structural tests, random hand validity or evaluator runtime tests; those validate code/fixtures, not source fidelity.
