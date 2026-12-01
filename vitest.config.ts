import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Claude Code puts each agent worktree, a full copy of the repo, under .claude/worktrees/: without this a
    // root `vitest run` runs every copy's tests too.
    exclude: [...configDefaults.exclude, '**/.claude/**'],
    // tdd-guard (fork-local): lets the Claude Code plugin see test runs from ~/coding/mcp sessions.
    reporters: ['default', ['tdd-guard-vitest', { projectRoot: '/Users/Akseldkw/coding/mcp' }]],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
