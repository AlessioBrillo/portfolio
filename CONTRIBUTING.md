# Contributing

A personal site, kept with the habits of a shared project.

## Workflow

1. Branch from `main` (`feat/...`, `fix/...`, `docs/...`, `chore/...`).
2. Make focused changes; keep files small and cohesive.
3. Run `npm run ci`, and `npm run e2e` after touching the page. Husky runs the type check
   and lint-staged on commit.
4. Open a PR using the template; link any relevant ADR. The merge gate is
   `.woodpecker/ci.yml`.

To add or change a project page see [`docs/content/rules.md`](docs/content/rules.md).

## Commit messages

Conventional Commits, enforced by commitlint:

```
<type>: <description>

[optional body]
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

## Architecture decisions

Non-obvious choices are recorded as ADRs in [`docs/adr/`](docs/adr/). ADRs are
immutable once accepted — a change of mind produces a new ADR that supersedes the
old one. If your change alters an accepted decision, add a new ADR rather than
editing the old one.

## Language

Code, comments, documentation and commits are in English. Site content is in Italian and
English, with the same facts in both.

## Do not commit

- The private design paper or any `*.paper.md` file (git-ignored).
- Secrets, `.env` files, or private content.
