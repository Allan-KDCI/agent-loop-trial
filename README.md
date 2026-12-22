# agent-loop-trial

A throwaway repo for testing CI, automated code review and merge rules. The code is made up and does
nothing useful. Please don't depend on it.

```bash
npm test            # fast tests
npm run test:slow   # slow tests
```

In CI, set the repository variable `DISABLE_SLOW_CHECKS` to `true` to skip the slow tests.
