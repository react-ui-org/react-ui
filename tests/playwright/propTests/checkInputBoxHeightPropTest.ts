import type { PropTests } from '../types';

/**
 * Test case for check fields with inputs as tall as box fields, e.g. set by a theme. Stories are
 * expected to apply the `themeProperties` prop as custom properties around the field.
 */
export const checkInputBoxHeightPropTest: PropTests = [
  {
    name: 'themeProperties:object=checkInputBoxHeight',
    props: {
      themeProperties: {
        '--rui-FormField--check__input--toggle__width': 'calc(2 * var(--rui-FormField--box--medium__height))',
        '--rui-FormField--check__input__size': 'var(--rui-FormField--box--medium__height)',
      },
    },
  },
];

/**
 * Test case for check fields with inputs taller than their tap target. Stories are expected to apply
 * the `themeProperties` prop as custom properties around the field.
 */
export const checkInputLargeBoxHeightPropTest: PropTests = [
  {
    name: 'themeProperties:object=checkInputLargeBoxHeight',
    props: {
      themeProperties: {
        '--rui-FormField--check__input--toggle__width': 'calc(2 * var(--rui-FormField--box--large__height))',
        '--rui-FormField--check__input__size': 'var(--rui-FormField--box--large__height)',
      },
    },
  },
];
