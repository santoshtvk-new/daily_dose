# DHRUV development workflow

- Keep original character assets and the stage-based modular structure.
- For every substantive change, run the relevant tests (all test scripts: `node --test tests/*.test.mjs`), update CHANGELOG.md, and commit clear, focused changes.
- Preserve existing saved progress via migrations when changing the save schema.
- Keep mythology, traditional beliefs, fictional abilities and established science distinct.
- Canonical remote: https://github.com/santoshtvk-new/daily_dose.git; canonical game branch: `master_vedichero`, an independent orphan history.
- Temporary or parallel game branches must start with `vedichero_` and originate from `master_vedichero`. Never merge the game into unrelated branches, or change the repository default branch.
- Sync each verified change to the canonical game branch once provisioned. Never force-push over user changes; fetch and reconcile first. The remote is public; do not publish private assets, credentials or personal data without authorization.
- Keep the hosted game and Git repository aligned with the same release. Do not imply automatic two-way sync unless configured and verified.
- Never commit credentials, personal save backups, or unrelated local files.
