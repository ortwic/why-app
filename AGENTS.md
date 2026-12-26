# Why-App: Agent working notes

Only what is specific for this project. Everything else is in these files:

| File | Content | Read |
|---|---|---|
| [agents.md](docs/shared/agents.md) | rules for agents, sessions and tokens | always |
| [contributing.md](docs/shared/contributing.md) | branches, commits, pull requests | before changing anything |
| [style-guide.md](docs/shared/style-guide.md) | code, names, files, tests | before changing code or tests |

## Project

- Angular 17 with Firebase, packages with pnpm.
- Integration branch: `develop`.
- Check: `pnpm build`, tests: `pnpm test` (needs the Firestore emulator).
- The shared rules in `docs/shared/` are changed in
  [dev-guidelines](https://github.com/ortwic/dev-guidelines) only.
