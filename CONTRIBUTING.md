# Contributing to LEAP Knowledge Base

Thanks for helping with LEAP Knowledge Base. A sample LEAP knowledge base built with Next.js, Sanity CMS, and Tailwind CSS, using public LEAP information plus demo ideas.

## Getting started

```bash
npm install
npm run dev
```

You will need your own Sanity project credentials in local environment variables; never commit them.

See the README for full setup, usage, and project status. Never commit
secrets, credentials, or personal data; use the example environment files
where provided.

## Branches and pull requests

- Work on a short-lived branch: `feature/<slug>`, `fix/<slug>`, or
  `docs/<slug>`.
- Open a pull request into the repository's integration branch (`develop`
  where one exists, otherwise `main`). Never commit directly to a protected
  branch.
- Keep PRs focused: one change, a clear summary, how you tested it, and
  screenshots or recordings for UI changes.
- Head branches are deleted after merge.

## Commits

- Conventional, scoped commits where practical:
  `feat(scope): add thing`, `fix(scope): correct thing`,
  `docs(readme): clarify setup`.
- PR commits carry the Copilot co-author trailer, per the maintainer's
  standing instruction:

  ```

  ```

## Ground rules

- **Honesty over magic.** Label simulations, demos, and limits plainly.
  Never fake a feature, a backend, or a test result.
- **Accessibility matters.** Keyboard access, visible focus, and readable
  contrast are part of done, not polish for later.
- **Privacy by default.** No tracking, logging, or data collection beyond
  what the README states.

## Licence

By contributing, you agree your contributions are licensed under the MIT
License in this repository.
