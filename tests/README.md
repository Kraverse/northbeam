# Test strategy

- Unit tests currently use Node's built-in test runner so the repository can test pure TypeScript utilities without adding an unverified dependency/lockfile change. Node 22's type stripping is enabled in CI.
- React Testing Library and Playwright remain the approved next additions. Add them with a generated, committed package-lock update and focused component/browser journeys; do not install floating dependencies in CI.
- Database policy tests must run against a dedicated Northbeam Supabase project, never the unrelated Dhobixpert project. Use synthetic identities and verify both allowed and denied cross-workspace reads/writes.
