import type { PropTest } from '../types';

export type SurroundingTextColorPropTest = PropTest & {
  expectedColors: {
    helpText: string;
    label: string;
    validationText: string;
  };
};

const surroundingTextColor = 'rgb(1, 2, 3)';
const labelColor = 'rgb(10, 20, 30)';
const helpTextColor = 'rgb(40, 50, 60)';
const validationTextColor = 'rgb(70, 80, 90)';
const disabledSurroundingTextColor = 'rgb(100, 110, 120)';
const disabledLabelColor = 'rgb(130, 140, 150)';
const disabledHelpTextColor = 'rgb(160, 170, 180)';
const disabledValidationTextColor = 'rgb(190, 200, 210)';
const stateSurroundingTextColor = 'rgb(11, 12, 13)';
const stateLabelColor = 'rgb(21, 22, 23)';
const stateHelpTextColor = 'rgb(31, 32, 33)';
const stateValidationTextColor = 'rgb(41, 42, 43)';
const stateDisabledSurroundingTextColor = 'rgb(51, 52, 53)';
const stateDisabledValidationTextColor = 'rgb(61, 62, 63)';

/**
 * Test cases for colors of the label, help text and validation text of form fields. Stories are
 * expected to apply the `themeProperties` prop as custom properties around the field.
 *
 * @param variantInfix Variant part of the custom property name, e.g. `box--outline`, `check` or `custom`.
 * @param stateProps Props that put the field into the `invalid` state.
 */
export const getSurroundingTextColorPropTests = (
  variantInfix: string,
  stateProps: Record<string, unknown> = { state: 'invalid' },
): SurroundingTextColorPropTest[] => [
  {
    expectedColors: {
      helpText: surroundingTextColor,
      label: surroundingTextColor,
      validationText: surroundingTextColor,
    },
    name: 'surrounding text color',
    props: {
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__surrounding-text-color`]: surroundingTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: helpTextColor,
      label: labelColor,
      validationText: validationTextColor,
    },
    name: 'individual colors take precedence over surrounding text color',
    props: {
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__help-text-color`]: helpTextColor,
        [`--rui-FormField--${variantInfix}--default__label-color`]: labelColor,
        [`--rui-FormField--${variantInfix}--default__surrounding-text-color`]: surroundingTextColor,
        [`--rui-FormField--${variantInfix}--default__validation-text-color`]: validationTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: surroundingTextColor,
      label: surroundingTextColor,
      validationText: validationTextColor,
    },
    name: 'single individual color',
    props: {
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__surrounding-text-color`]: surroundingTextColor,
        [`--rui-FormField--${variantInfix}--default__validation-text-color`]: validationTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: disabledSurroundingTextColor,
      label: disabledSurroundingTextColor,
      validationText: disabledSurroundingTextColor,
    },
    name: 'disabled surrounding text color',
    props: {
      disabled: true,
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__surrounding-text-color`]: surroundingTextColor,
        [`--rui-FormField--${variantInfix}--disabled__surrounding-text-color`]: disabledSurroundingTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: disabledHelpTextColor,
      label: disabledLabelColor,
      validationText: disabledValidationTextColor,
    },
    name: 'disabled individual colors',
    props: {
      disabled: true,
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__label-color`]: labelColor,
        [`--rui-FormField--${variantInfix}--disabled__help-text-color`]: disabledHelpTextColor,
        [`--rui-FormField--${variantInfix}--disabled__label-color`]: disabledLabelColor,
        [`--rui-FormField--${variantInfix}--disabled__surrounding-text-color`]: disabledSurroundingTextColor,
        [`--rui-FormField--${variantInfix}--disabled__validation-text-color`]: disabledValidationTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: disabledSurroundingTextColor,
      label: labelColor,
      validationText: disabledSurroundingTextColor,
    },
    name: 'disabled individual color falls back to its default counterpart',
    props: {
      disabled: true,
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__label-color`]: labelColor,
        [`--rui-FormField--${variantInfix}--disabled__surrounding-text-color`]: disabledSurroundingTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: stateSurroundingTextColor,
      label: stateSurroundingTextColor,
      validationText: stateSurroundingTextColor,
    },
    name: 'state colors replace variant colors',
    props: {
      ...stateProps,
      themeProperties: {
        [`--rui-FormField--${variantInfix}--default__label-color`]: labelColor,
        [`--rui-FormField--${variantInfix}--default__surrounding-text-color`]: surroundingTextColor,
        '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: stateHelpTextColor,
      label: stateLabelColor,
      validationText: stateValidationTextColor,
    },
    name: 'state individual colors take precedence over state surrounding text color',
    props: {
      ...stateProps,
      themeProperties: {
        '--rui-FormField--invalid--default__help-text-color': stateHelpTextColor,
        '--rui-FormField--invalid--default__label-color': stateLabelColor,
        '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
        '--rui-FormField--invalid--default__validation-text-color': stateValidationTextColor,
      },
    },
  },
  {
    expectedColors: {
      helpText: stateDisabledSurroundingTextColor,
      label: stateDisabledSurroundingTextColor,
      validationText: stateDisabledValidationTextColor,
    },
    name: 'disabled state colors replace disabled variant colors',
    props: {
      ...stateProps,
      disabled: true,
      themeProperties: {
        [`--rui-FormField--${variantInfix}--disabled__label-color`]: disabledLabelColor,
        [`--rui-FormField--${variantInfix}--disabled__surrounding-text-color`]: disabledSurroundingTextColor,
        '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
        '--rui-FormField--invalid--disabled__surrounding-text-color': stateDisabledSurroundingTextColor,
        '--rui-FormField--invalid--disabled__validation-text-color': stateDisabledValidationTextColor,
      },
    },
  },
];
