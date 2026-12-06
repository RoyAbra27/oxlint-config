// The shared base: the Cloudflare preset, pinned to an exact version in package.json so an
// upstream release never changes a project's lint result until this package bumps it.
// Use in a project's oxlint.config.ts:
//   import house from '@royabra27/oxlint-config' // or '@royabra27/oxlint-config/hono'
//   export default defineConfig({ extends: [house], env: house.env, ignorePatterns: house.ignorePatterns })
import cloudflare from '@cloudflare/oxlint-config';

export default {
  ...cloudflare,
  rules: {
    ...cloudflare.rules,
    // braces only where a missing one hides a bug (a multi-line body); one-line `if (x) return` stays, there is no formatter to tidy what --fix writes
    curly: ['error', 'multi-line'],
  },
};
