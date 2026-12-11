# ADR-0003: `.claude/skills` is a symlink to `.agents/skills`

## Context

The engineering skills from [mattpocock/skills](https://github.com/mattpocock/skills) are installed under `.agents/skills/` and tracked in `skills-lock.json` — the same set ceefax-ui uses. That directory is the **managed source of truth** and is regenerated from the lockfile. Claude Code only auto-discovers skills from `.claude/skills/`, and the skills cross-reference each other by bare name (e.g. `grill-with-docs` → `/grilling` + `/domain-modeling`), so they must be exposed as a set.

## Decision

`.claude/skills` is a single **relative symlink** to `../.agents/skills`, committed to the repo — the same convention as ceefax-ui (its ADR-0005). `.agents/skills` stays canonical; the symlink is a zero-drift view of it.

## Consequences

- Updates to `.agents/skills` are reflected in Claude Code immediately; nothing to re-sync.
- Don't "de-duplicate" the two directories — deleting either breaks skill discovery.
- `code-review` overlaps Claude Code's built-in `/code-review`; tolerated, as in ceefax-ui. If it misbehaves, switch to per-skill symlinks and omit that one.
