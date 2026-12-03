# Contributing to StreamLab

## Workflow

1. Branch off `main` (see [Branch names](#branch-names)).
2. Make one focused change per branch.
3. Run `pnpm check` (lint, typecheck and tests) before pushing.
4. Open a pull request. `main` is protected: every change goes through a PR, and the `quality` and `build` checks must pass.
5. Squash and merge. The PR title becomes the commit on `main`, so it must follow the commit message rules below.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<scope>): <summary>
```

Examples from this repository:

```
feat(domain): channel schema, catalog port and ranking rule
fix(api): reject repeated query params in channels route
perf(browse): give high fetch priority only to the first card image
ci: add Lighthouse CI job with LCP and CLS budgets
chore(deps): add Vercel CLI for CI deploys
```

### Types

| Type | Use it for |
|---|---|
| `feat` | A new feature or user-visible behavior |
| `fix` | A bug fix, including security patches to dependencies |
| `perf` | A change that makes the app faster or lighter |
| `refactor` | A code change that neither fixes a bug nor adds a feature |
| `test` | Adding or changing tests only |
| `docs` | Documentation only, including case studies |
| `ci` | GitHub Actions workflows, Lighthouse CI and deploy config |
| `build` | The build system: Next.js, TypeScript or bundler config |
| `style` | Formatting only, no change in behavior |
| `chore` | Maintenance that fits nowhere else, such as dependency updates |

Use one of these types and no others. A change to `.github/workflows/` is `ci`, even when it deploys.

### Scopes

The scope is optional and names the part of the app the change touches. Use the same names as the folders in `src/` or the area of the repo:

- `domain`, `infrastructure`, `shared`, `state`: the matching layer in `src/`
- `browse` (and later `search`, `channel`, `chat`, `dashboard`): a feature in `src/features/`
- `api`, `layout`: route handlers and the root layout in `src/app/`
- `deps`: dependency changes
- `perf`: performance case studies in `docs/`

Leave the scope out when a change spans the whole repo, as with most `ci` commits.

### Summary

- Write it in the imperative mood: "add", "fix", "remove", not "added" or "adds".
- Start with a lowercase letter and do not end with a period.
- Keep the whole first line within 72 characters. For PR titles, aim for about 66, since squash merging adds ` (#NN)` at the end.
- Say what the change does, not which files it touches.

If the change needs more explanation, leave a blank line after the summary and add a body that explains why.

## Branch names

```
<type>/<short-description>
```

Use the same types as commits and lowercase words joined by hyphens, for example `feat/browse-grid`, `ci/lighthouse` or `fix/next-16.4.6`.

Use the `exp/` prefix for experiments that must never be merged, such as breaking a performance budget on purpose to check that CI catches it. Close those PRs without merging.

## Architecture rules

The layers in `src/` may only import each other in these ways. ESLint enforces the first three, so `pnpm lint` fails if you break them:

- `domain` is pure TypeScript: no React or Next.js, and it imports only Zod and `@/shared/lib`.
- `shared` has no business knowledge and imports no other layer.
- `features` call ports from `domain` and never import `infrastructure`. Only `app` wires adapters.
- Features do not import each other. This one is not enforced by ESLint yet, so check it in review.
