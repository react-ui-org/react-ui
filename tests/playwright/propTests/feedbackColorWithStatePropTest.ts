import type { PropTests } from '../types';

// `state` takes precedence over `color`, so each case must look the same as the `state` alone.
export const feedbackColorWithStatePropTest: PropTests = [
  {
    name: 'color:string=danger & state:string=valid',
    props: {
      color: 'danger',
      state: 'valid',
    },
  },
  {
    name: 'color:string=info & state:string=changed',
    props: {
      color: 'info',
      state: 'changed',
    },
  },
];
