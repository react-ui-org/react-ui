import React, {
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { FormLayout } from '../../FormLayout';
import { FormLayoutContext } from '../../FormLayout/FormLayoutContext';
import { TextField } from '../../TextField';
import { CheckboxField } from '..';
import type { CheckboxFieldProps } from '..';
import {
  useSpy,
  withSpy,
} from '../../../../tests/playwright/utils/spy';
import type { StoryProps } from '../../../../tests/playwright';

type CheckboxFieldForTestProps = StoryProps<CheckboxFieldProps, 'label'>;
type CheckboxFieldForRefTestProps = CheckboxFieldForTestProps & {
  testRefAttrName: string;
  testRefAttrValue: string;
};
type CheckboxFieldForThemeTestProps = CheckboxFieldForTestProps & {
  themeProperties: Record<string, string>;
};
export type CheckboxForFormLayoutTestsProps = CheckboxFieldForTestProps & {
  layout: 'vertical' | 'horizontal';
};
type CheckboxForFormLayoutThemeTestsProps = CheckboxFieldForThemeTestProps & {
  layout: 'vertical' | 'horizontal';
};

const defaultLabel = 'test-label';

export const CheckboxFieldForTest = ({
  label = defaultLabel,
  ...props
}: CheckboxFieldForTestProps) => (
  <CheckboxField
    label={label}
    {...props}
  />
);

export const CheckboxFieldForRefTest = ({
  label = defaultLabel,
  testRefAttrName,
  testRefAttrValue,
  ...props
}: CheckboxFieldForRefTestProps) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.setAttribute(testRefAttrName, testRefAttrValue);
  }, [testRefAttrName, testRefAttrValue]);

  return (
    <CheckboxField
      label={label}
      {...props}
      ref={ref}
    />
  );
};

export const CheckboxFieldForThemeTest = ({
  themeProperties,
  ...props
}: CheckboxFieldForThemeTestProps) => (
  <div style={themeProperties}>
    <CheckboxFieldForTest {...props} />
  </div>
);

export const CheckboxFieldInNarrowContainerForTest = (props: CheckboxFieldForTestProps) => (
  <div style={{
    overflow: 'auto',
    width: '100px',
  }}
  >
    <CheckboxFieldForTest {...props} />
  </div>
);

export const CheckboxForFormLayoutLabelWidthTests = () => (
  <FormLayout fieldLayout="horizontal" labelWidth="100px">
    <CheckboxField label={defaultLabel} />
    <CheckboxField label="another-test-label" />
  </FormLayout>
);

export const CheckboxForFormLayoutTests = ({
  label = defaultLabel,
  layout,
  ...props
}: CheckboxForFormLayoutTestsProps) => {
  const values = useMemo(() => ({ layout }), [layout]);

  return (
    <FormLayoutContext.Provider
      value={values}
    >
      <CheckboxField
        label={label}
        {...props}
      />
      <CheckboxField
        label="another-test-label"
        {...props}
      />
    </FormLayoutContext.Provider>
  );
};

export const CheckboxForFormLayoutThemeTests = ({
  label = defaultLabel,
  layout,
  themeProperties,
  ...props
}: CheckboxForFormLayoutThemeTestsProps) => (
  <div style={themeProperties}>
    <FormLayout fieldLayout={layout}>
      <TextField label="text-field-label" />
      <CheckboxField
        label={label}
        {...props}
      />
      <CheckboxField
        label="another-test-label"
        labelPosition="before"
      />
      <TextField label="another-text-field-label" />
    </FormLayout>
  </div>
);

export const CheckboxFieldSpyForTest = withSpy((props: CheckboxFieldForTestProps) => {
  const onChange = useSpy('onChange', () => true);

  return (
    <CheckboxFieldForTest
      onChange={onChange}
      {...props}
    />
  );
});
