// The shared base: the Cloudflare preset, pinned to an exact version in package.json, so a preset
// release reaches a project only through a bump here. oxlint itself and the preset's JS plugins still float in ranges.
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
