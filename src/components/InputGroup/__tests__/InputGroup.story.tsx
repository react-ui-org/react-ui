import React from 'react';
import { InputGroup } from '..';
import type { InputGroupProps } from '..';
import { SelectField } from '../../SelectField';
import { Button } from '../../Button';
import { CheckboxField } from '../../CheckboxField';
import { FormLayout } from '../../FormLayout';
import { TextField } from '../../TextField';
import { Toggle } from '../../Toggle';
import type { State } from '../../../types';
import type { StoryProps } from '../../../../tests/playwright';

type InputGroupTestProps = StoryProps<InputGroupProps, 'label'> & {
  // Children rendered by the story instead of `children`, which cannot be passed as JSX to `mount()`
  childrenVariant?: 'multiple' | 'single';
};
type InputGroupWithCustomInputTestProps = InputGroupTestProps & {
  inputProps?: { state: State };
  // Overrides `inputProps` for the text field to combine different states
  textFieldInputProps?: { state: State };
};
type InputGroupForThemeTestProps = InputGroupWithCustomInputTestProps & {
  themeProperties: Record<string, string>;
};
type InputGroupWithCheckFieldTestProps = StoryProps<InputGroupProps, 'label'> & {
  checkField: 'checkbox' | 'toggle';
  inputProps?: {
    checked?: boolean;
    label?: string;
    state?: State;
  };
  // Wraps the check field in a block element like a consumer component would
  isCheckFieldWrapped?: boolean;
  // Other children of the group: after the check field, none, or a text field before and a button after it
  sibling: 'button' | 'none' | 'textField' | 'textFieldAndButton';
};
type InputGroupWithCheckFieldForThemeTestProps = InputGroupWithCheckFieldTestProps & {
  themeProperties: Record<string, string>;
};
type InputGroupWithCheckFieldForFormLayoutTestsProps = InputGroupWithCheckFieldTestProps & {
  layout: 'vertical' | 'horizontal';
};

const options = [
  {
    label: 'Option 1',
    value: 'option1',
  },
  {
    label: 'Option 2',
    value: 'option2',
  },
  {
    label: 'Option 3',
    value: 'option3',
  },
];

const defaultChildren = [
  <SelectField
    key="selectField"
    label="Select label"
    options={options}
    value={options[0].value}
  />,
  <TextField
    key="textField"
    label="Text label"
    placeholder="Placeholder"
  />,
  <Button
    key="button"
    label="Submit"
  />,
];

const childrenVariants = {
  multiple: defaultChildren,
  single: (
    <TextField
      label="Text label"
      placeholder="Placeholder"
    />
  ),
};

export const InputGroupForTest = ({
  children,
  childrenVariant,
  label = 'Input group label',
  ...props
}: InputGroupTestProps) => (
  <InputGroup label={label} {...props}>
    {childrenVariant ? childrenVariants[childrenVariant] : (children ?? defaultChildren)}
  </InputGroup>
);

export const InputGroupWithCustomInputPropsForTest = ({
  ...props
}: InputGroupWithCustomInputTestProps) => {
  const {
    inputProps,
    label = 'Input group label',
    textFieldInputProps,
    ...inputGroupProps
  } = props;

  return (
    <InputGroup label={label} {...inputGroupProps}>
      <SelectField
        label="Select label"
        options={options}
        value={options[0].value}
        {...inputProps}
      />
      <TextField
        label="Text label"
        placeholder="Placeholder"
        {...inputProps}
        {...textFieldInputProps}
      />
      <Button label="Submit" />
    </InputGroup>
  );
};

export const InputGroupForThemeTest = ({
  themeProperties,
  ...props
}: InputGroupForThemeTestProps) => (
  <div style={themeProperties}>
    <InputGroupWithCustomInputPropsForTest {...props} />
  </div>
);

export const InputGroupWithCheckFieldForTest = ({
  checkField,
  inputProps,
  isCheckFieldWrapped = false,
  label = 'Input group label',
  sibling,
  ...props
}: InputGroupWithCheckFieldTestProps) => {
  const CheckField = checkField === 'toggle' ? Toggle : CheckboxField;
  const checkFieldElement = (
    <CheckField
      helpText="Help text"
      label="Check label"
      onChange={() => {}}
      validationText="Validation text"
      {...inputProps}
    />
  );
  const textField = (
    <TextField
      label="Text label"
      placeholder="Placeholder"
    />
  );

  return (
    <InputGroup label={label} {...props}>
      {sibling === 'textFieldAndButton' && textField}
      {isCheckFieldWrapped
        ? (
          <div id="check-field-wrapper">
            {checkFieldElement}
          </div>
        )
        : checkFieldElement}
      {(sibling === 'button' || sibling === 'textFieldAndButton') && (
        <Button label="Clear" />
      )}
      {sibling === 'textField' && textField}
    </InputGroup>
  );
};

export const InputGroupWithCheckFieldForThemeTest = ({
  themeProperties,
  ...props
}: InputGroupWithCheckFieldForThemeTestProps) => (
  <div style={themeProperties}>
    <InputGroupWithCheckFieldForTest {...props} />
  </div>
);

export const InputGroupWithCheckFieldInNarrowContainerForTest = (props: InputGroupWithCheckFieldTestProps) => (
  <div style={{
    overflow: 'auto',
    width: '100px',
  }}
  >
    <InputGroupWithCheckFieldForTest {...props} />
  </div>
);

export const InputGroupWithoutChildrenForTest = ({
  label = 'Input group label',
  ...props
}: InputGroupTestProps) => (
  <InputGroup label={label} {...props} />
);

export const InputGroupWithCheckFieldForFormLayoutTests = ({
  layout,
  ...props
}: InputGroupWithCheckFieldForFormLayoutTestsProps) => (
  <FormLayout fieldLayout={layout}>
    <TextField label="Text field label" />
    <InputGroupWithCheckFieldForTest {...props} />
  </FormLayout>
);
