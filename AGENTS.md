# DHRUV development workflow

- Keep original character assets and the stage-based modular structure.
- For every substantive change, run the relevant tests (all test scripts: `node --test tests/*.test.mjs`), update CHANGELOG.md, and commit clear, focused changes.
- Preserve existing saved progress via migrations when changing the save schema.
- Keep mythology, traditional beliefs, fictional abilities and established science distinct.
- Sync each verified change to the dedicated GitHub repository once the remote is provisioned. Never force-push over user changes; fetch and reconcile first.
- Keep the hosted game and Git repository aligned with the same release. Do not imply automatic two-way sync unless configured and verified.
- Never commit credentials, personal save backups, or unrelated local files.
