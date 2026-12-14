import {
  expect,
  getSurroundingTextColorPropTests,
  test,
} from '../../../../tests/playwright';
import { customFieldStatesPropTest } from './_propTests/customFieldTests/customFieldStatesPropTest';
import { customFieldLabelAlignmentPropTest } from './_propTests/customFieldTests/customFieldLabelAlignmentPropTest';
import { customFieldRequiredPropTest } from './_propTests/customFieldTests/customFieldRequiredPropTest';
import { customFieldStatesDisabledPropTest } from './_propTests/customFieldTests/customFieldStatesDisabledPropTest';

test.describe('FormLayoutCustomField', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...customFieldLabelAlignmentPropTest,
        ...customFieldStatesPropTest,
        ...customFieldStatesDisabledPropTest,
        ...customFieldRequiredPropTest,
      ].forEach(({
        name,
        onBeforeTest,
        onBeforeSnapshot,
        props,
        customFieldLayoutProps,
        customFieldProps,
      }) => {
        test(name, async ({
          mount,
          page,
        }) => {
          if (onBeforeTest) {
            await onBeforeTest(page);
          }

          const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForTest', {
            ...props,
            customFieldLayoutProps,
            customFieldProps,
          });

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });
    });

    test.describe('non-visual', () => {
      test('pass id into custom field', async ({ mount }) => {
        const id = 'custom-id';

        const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForTest', {
          customFieldLayoutProps: {
            id,
            label: 'CustomLayoutFieldLabel',
          },
          customFieldProps: {
            label: 'CustomFieldLabel',
          },
          fieldLayout: 'horizontal',
        });

        await expect(component.locator(`div[id=${id}]`)).not.toBeEmpty();
        await expect(component.locator(`div[id=${id}__label]`)).not.toBeEmpty();
        await expect(component.locator(`div[id=${id}__field]`)).not.toBeEmpty();
      });

      test('render label with labelForId', async ({ mount }) => {
        const id = 'custom-id';
        const labelForId = 'custom-labelForId';

        const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForTest', {
          customFieldLayoutProps: {
            id,
            label: 'CustomFieldLabel',
            labelForId,
          },
          customFieldProps: {
            label: 'CustomFieldLabel',
          },
        });

        await expect(component.locator(`label[id=${id}__label][for=${labelForId}]`)).not.toBeEmpty();
      });

      test.describe('surrounding text colors', () => {
        const testLabel = 'testLabel';

        getSurroundingTextColorPropTests('custom').forEach(({
          expectedColors,
          name,
          props,
        }) => {
          test(name, async ({ mount }) => {
            const {
              themeProperties,
              ...customFieldLayoutProps
            } = props;

            const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForThemeTest', {
              customFieldLayoutProps: {
                label: testLabel,
                ...customFieldLayoutProps,
              },
              themeProperties,
            });

            await expect(component.getByText(testLabel)).toHaveCSS('color', expectedColors.label);
          });
        });

        test('state colors are kept on hover', async ({ mount }) => {
          const stateSurroundingTextColor = 'rgb(11, 12, 13)';

          const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForThemeTest', {
            customFieldLayoutProps: {
              label: testLabel,
              state: 'invalid',
            },
            themeProperties: {
              '--rui-FormField--custom--default__label-color': 'rgb(10, 20, 30)',
              '--rui-FormField--custom--default__surrounding-text-color': 'rgb(1, 2, 3)',
              '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
            },
          });

          await component.getByText(testLabel).hover();

          await expect(component.getByText(testLabel)).toHaveCSS('color', stateSurroundingTextColor);
        });

        test('nested field does not take over state colors', async ({ mount }) => {
          const testHelpText = 'testHelpText';
          const testValidationText = 'testValidationText';
          const helpTextColor = 'rgb(40, 50, 60)';
          const stateSurroundingTextColor = 'rgb(11, 12, 13)';

          const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForThemeTest', {
            customFieldLayoutProps: {
              label: testLabel,
              state: 'invalid',
            },
            fileInputFieldProps: {
              helpText: testHelpText,
              validationText: testValidationText,
            },
            themeProperties: {
              '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
              '--rui-FormField__help-text__color': helpTextColor,
            },
          });

          await expect(component.getByText(testLabel)).toHaveCSS('color', stateSurroundingTextColor);
          await expect(component.getByText(testHelpText)).toHaveCSS('color', helpTextColor);
          await expect(component.getByText(testValidationText)).toHaveCSS('color', helpTextColor);
        });
      });
    });

    test.describe('functionality', () => {
      test('render null when no children to custom field provided', async ({ mount }) => {
        const component = await mount('FormLayoutCustomField/FormLayoutCustomFieldForTest');

        const numberOfInputComponents = await component.getByRole('textbox').count();
        expect(numberOfInputComponents).toBe(2);
      });
    });
  });
});
