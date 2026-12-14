import React, {
  useEffect,
  useMemo,
  useRef,
} from 'react';
import {
  FormLayout,
  FormLayoutContext,
} from '../../FormLayout';
import { TextField } from '../../TextField';
import { Toggle } from '..';
import type { ToggleProps } from '..';
import {
  useSpy,
  withSpy,
} from '../../../../tests/playwright/utils/spy';
import type { StoryProps } from '../../../../tests/playwright';

type ToggleForTestProps = StoryProps<ToggleProps, 'label'>;
type ToggleForRefTestProps = ToggleForTestProps & {
  testRefAttrName: string;
  testRefAttrValue: string;
};
type ToggleForThemeTestProps = ToggleForTestProps & {
  themeProperties: Record<string, string>;
};
export type ToggleForFormLayoutTestsProps = ToggleForTestProps & {
  layout: 'vertical' | 'horizontal';
};
type ToggleForFormLayoutThemeTestsProps = ToggleForThemeTestProps & {
  layout: 'vertical' | 'horizontal';
};

const defaultLabel = 'test-label';

export const ToggleForTest = ({
  label = defaultLabel,
  ...props
}: ToggleForTestProps) => (
  <Toggle
    label={label}
    {...props}
  />
);

export const ToggleForRefTest = ({
  label = defaultLabel,
  testRefAttrName,
  testRefAttrValue,
  ...props
}: ToggleForRefTestProps) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.setAttribute(testRefAttrName, testRefAttrValue);
  }, [testRefAttrName, testRefAttrValue]);

  return (
    <Toggle
      label={label}
      {...props}
      ref={ref}
    />
  );
};

export const ToggleForThemeTest = ({
  themeProperties,
  ...props
}: ToggleForThemeTestProps) => (
  <div style={themeProperties}>
    <ToggleForTest {...props} />
  </div>
);

export const ToggleInNarrowContainerForTest = (props: ToggleForTestProps) => (
  <div style={{
    overflow: 'auto',
    width: '100px',
  }}
  >
    <ToggleForTest {...props} />
  </div>
);

export const ToggleForFormLayoutLabelWidthTests = () => (
  <FormLayout fieldLayout="horizontal" labelWidth="100px">
    <Toggle label={defaultLabel} />
    <Toggle label="another-test-label" />
  </FormLayout>
);

export const ToggleForFormLayoutTests = ({
  label = defaultLabel,
  layout,
  ...props
}: ToggleForFormLayoutTestsProps) => {
  const values = useMemo(() => ({ layout }), [layout]);

  return (
    <FormLayoutContext.Provider
      value={values}
    >
      <Toggle
        label={label}
        {...props}
      />
      <Toggle
        label="another-test-label"
        {...props}
      />
    </FormLayoutContext.Provider>
  );
};

export const ToggleForFormLayoutThemeTests = ({
  label = defaultLabel,
  layout,
  themeProperties,
  ...props
}: ToggleForFormLayoutThemeTestsProps) => (
  <div style={themeProperties}>
    <FormLayout fieldLayout={layout}>
      <TextField label="text-field-label" />
      <Toggle
        label={label}
        {...props}
      />
      <Toggle
        label="another-test-label"
        labelPosition="before"
      />
      <TextField label="another-text-field-label" />
    </FormLayout>
  </div>
);

export const ToggleSpyForTest = withSpy((props: ToggleForTestProps) => {
  const onChange = useSpy('onChange', () => true);

  return (
    <ToggleForTest
      onChange={onChange}
      {...props}
    />
  );
});
