import React from 'react';
import type { ComponentProps } from 'react';
import { FileInputField } from '../../FileInputField';
import type { FileInputFieldProps } from '../../FileInputField';
import { TextField } from '../../TextField';
import {
  FormLayout,
  FormLayoutCustomField,
} from '..';
import type {
  FormLayoutCustomFieldProps,
  FormLayoutProps,
} from '..';

type FormLayoutForTestProps = FormLayoutProps;
type FormLayoutCustomFieldForTestProps = FormLayoutForTestProps & {
  customFieldLayoutProps?: FormLayoutCustomFieldProps;
  customFieldProps?: ComponentProps<typeof TextField>;
};
type FormLayoutCustomFieldForThemeTestProps = {
  customFieldLayoutProps?: FormLayoutCustomFieldProps;
  fileInputFieldProps?: Partial<FileInputFieldProps>;
  themeProperties: Record<string, string>;
};

export const FormLayoutCustomFieldForTest = (props: FormLayoutCustomFieldForTestProps) => {
  const {
    customFieldLayoutProps,
    customFieldProps,
    ...restProps
  } = props;

  return (
    <FormLayout {...restProps}>
      <TextField label="Label1" />
      <TextField label="Label2" />
      <FormLayoutCustomField {...customFieldLayoutProps}>
        {customFieldProps ? <TextField {...customFieldProps} /> : null}
      </FormLayoutCustomField>
    </FormLayout>
  );
};

export const FormLayoutCustomFieldForThemeTest = ({
  customFieldLayoutProps,
  fileInputFieldProps,
  themeProperties,
}: FormLayoutCustomFieldForThemeTestProps) => (
  <div style={themeProperties}>
    <FormLayout>
      <FormLayoutCustomField {...customFieldLayoutProps}>
        <FileInputField
          id="nested-file-input-field"
          label="Nested file input field"
          onFilesChanged={() => {}}
          {...fileInputFieldProps}
        />
      </FormLayoutCustomField>
    </FormLayout>
  </div>
);
