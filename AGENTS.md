# Why-App: Agent working notes

Only what is specific for this project. Everything else is in these files:

| File | Content | Read |
|---|---|---|
| [agent-rules.md](docs/shared/agent-rules.md) | rules for agents, sessions and tokens | always |
| [contributing.md](docs/shared/contributing.md) | branches, commits, pull requests | before changing anything |
| [style-guide.md](docs/shared/style-guide.md) | code, names, files, tests | before changing code or tests |
| [rxjs.md](docs/shared/tech-stack/rxjs.md), [firebase.md](docs/shared/tech-stack/firebase.md) | rules per technology | before changing code |

## Project

- Angular 17 with Firebase, packages with pnpm.
- Integration branch: `develop`.
- Check: `pnpm build`, tests: `pnpm test` (needs the Firestore emulator).
- The shared rules in `docs/shared/` are changed in
  [dev-guidelines](https://github.com/ortwic/dev-guidelines) only.
