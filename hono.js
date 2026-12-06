import base from './index.js';

// hono/jsx renders HTML attribute names (class, for, tabindex) and keys do nothing in server-rendered lists,
// so these React DOM rules only produce false positives there.
export default {
  ...base,
  rules: {
    ...base.rules,
    'react/no-unknown-property': 'off',
    'react/jsx-key': 'off',
  },
};
