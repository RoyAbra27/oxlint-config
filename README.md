# @royabra27/oxlint-config

One lint base for my JS/TS projects: [`@cloudflare/oxlint-config`](https://www.npmjs.com/package/@cloudflare/oxlint-config) pinned to an exact version, with `curly` relaxed to `multi-line`.

- `@royabra27/oxlint-config`: the base.
- `@royabra27/oxlint-config/hono`: for hono/jsx server rendering. Also turns off the React DOM and React Compiler rules that only misfire there.

## Install

```sh
npm i -D github:RoyAbra27/oxlint-config#v0.1.0 oxlint tsrs
```

`oxlint.config.ts` (Node ^22.18 or >=24):

```ts
import house from '@royabra27/oxlint-config'; // or '@royabra27/oxlint-config/hono'
import { defineConfig } from 'oxlint';

export default defineConfig({ extends: [house], env: house.env, ignorePatterns: house.ignorePatterns });
```

## Adopting in an existing project

1. Run `npx oxlint --fix` twice (one fix can expose the next). Never `--fix-suggestions`: it deletes `console` calls and renames hono's `class` to `className`.
2. Run `tsc`: `unicorn/prefer-set-has` turns an array into a Set but keeps the `T[]` annotation. Retype it by hand.
3. Turn every rule that still has hits off in the project config, one line each: `'rule': 'off', // temp: <count>`. Clear them one rule at a time.
4. Add the `--fix` commit's full SHA to `.git-blame-ignore-revs` and run `git config blame.ignoreRevsFile .git-blame-ignore-revs`.
5. When a promise rule flags a callback, check what the caller does with its return value (`.catch`, `await`) before adding `void`; widen the callback's return type to `unknown` instead.

**NestJS, TypeORM or anything with `emitDecoratorMetadata`:** set `'typescript/consistent-type-imports': 'off'` before `--fix`. Its fixer turns class imports used only as constructor parameter types into `import type`, which removes the runtime reference dependency injection reads.

Without a formatter, the fixers leave some glued output (`{return (` ... `)}`). Tidy it by hand.

## Bumping the preset

1. Dependabot (`.github/dependabot.yml`) opens a PR once a month when a new `@cloudflare/oxlint-config` is out. Merge it (or change the pinned version yourself), then tag a new version. Never move a published tag.
2. In each project, change `#vX.Y.Z` and run `npx oxlint .`. New hits become `// temp` lines.
