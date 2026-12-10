import type { PropTests } from '../types';

// `state` takes precedence over `color`, so each case must look the same as the `state` alone.
export const neutralColorWithStatePropTest: PropTests = [
  {
    name: 'color:string=light & state:string=changed',
    props: {
      color: 'light',
      state: 'changed',
    },
  },
  {
    name: 'color:string=dark & state:string=invalid',
    props: {
      color: 'dark',
      state: 'invalid',
    },
  },
];
