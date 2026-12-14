import type { PropTests } from '../../../../../tests/playwright/types';

export const checkFieldChildrenPropTest: PropTests = [
  ['toggle', 'button'],
  ['toggle', 'textField'],
  ['checkbox', 'button'],
  ['checkbox', 'textField'],
].map(([checkField, sibling]) => ({
  name: `children:node[${checkField},${sibling}]`,
  props: {
    checkField,
    sibling,
  },
}));

export const checkFieldPositionPropTest: PropTests = [
  ['toggle', 'none', 'toggle'],
  ['toggle', 'textFieldAndButton', 'textField,toggle,button'],
  ['checkbox', 'none', 'checkbox'],
  ['checkbox', 'textFieldAndButton', 'textField,checkbox,button'],
].map(([checkField, sibling, children]) => ({
  name: `children:node[${children}]`,
  props: {
    checkField,
    sibling,
  },
}));

export const checkFieldCheckedPropTest: PropTests = [
  {
    name: 'inputProps:checked=true',
    props: { inputProps: { checked: true } },
  },
  {
    name: 'inputProps:checked=false',
    props: { inputProps: { checked: false } },
  },
];

export const checkFieldStatePropTest: PropTests = [
  {
    name: 'inputProps:checked=true,state=invalid',
    props: {
      inputProps: {
        checked: true,
        state: 'invalid',
      },
      validationTexts: ['Validation text.'],
    },
  },
];

export const checkFieldFocusPropTest: PropTests = checkFieldChildrenPropTest.map(({
  name,
  props,
}) => ({
  name: `${name} & focused`,
  onBeforeSnapshot: async (page, component) => {
    await component.getByRole('checkbox').focus();
  },
  props,
}));
