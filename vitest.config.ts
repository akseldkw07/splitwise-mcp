import { defineFleetConfig } from '@chrischall/mcp-utils/test/vitest';

// The fleet preset excludes agent worktrees (.claude/**), node_modules and dist.
// Coverage is reported (npm run test:coverage), not thresholded.
export default defineFleetConfig({
  test: {
    // tdd-guard (fork-local): lets the Claude Code plugin see test runs from ~/coding/mcp sessions.
    reporters: ['default', ['tdd-guard-vitest', { projectRoot: '/Users/Akseldkw/coding/mcp' }]],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
