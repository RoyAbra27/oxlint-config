import base from './index.js';

// hono/jsx renders HTML attribute names (class, for, tabindex) and keys do nothing in server-rendered lists,
// so these React DOM rules only produce false positives there.
// The React Compiler rules assume components re-render and get memoized; hono renders once on the server, so they go too.
// rules-of-hooks and exhaustive-deps stay: hono/jsx/dom has hooks.
export default {
  ...base,
  rules: {
    ...base.rules,
    'react/no-unknown-property': 'off',
    'react/jsx-key': 'off',
    'react/purity': 'off',
    'react/static-components': 'off',
    'react/refs': 'off',
    'react/immutability': 'off',
    'react/globals': 'off',
    'react/use-memo': 'off',
    'react/preserve-manual-memoization': 'off',
    'react/set-state-in-render': 'off',
  },
};
