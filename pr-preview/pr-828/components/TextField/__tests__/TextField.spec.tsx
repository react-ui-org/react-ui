import {
  expect,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';
import { inputSizePropTest } from './_propTests/inputSizePropTest';
import { typePropTest } from './_propTests/typePropTest';

test.describe('TextField', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...propTests.defaultComponentPropTest,
        ...mixPropTests([
          propTests.disabledPropTest,
          propTests.statePropTest,
          propTests.variantPropTest,
        ]),
        ...mixPropTests([
          propTests.fullWidthPropTest,
          propTests.layoutPropTest,
        ]),
        ...propTests.helpTextAndValidationTextPropType,
        ...inputSizePropTest,
        ...propTests.isLabelVisiblePropTest,
        ...propTests.labelPropTest,
        ...propTests.requiredPropTest,
        ...mixPropTests([
          propTests.renderAsRequiredPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          propTests.requiredPropTest,
          propTests.statePropTest,
        ]),
        ...propTests.sizePropTest,
        ...typePropTest,
      ].forEach(({
        name,
        onBeforeTest,
        onBeforeSnapshot,
        props,
      }) => {
        test(name, async ({
          mount,
          page,
        }) => {
          if (onBeforeTest) {
            await onBeforeTest(page);
          }

          const component = await mount('TextField/TextFieldForTest', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });
    });

    test.describe('non-visual', () => {
      test('id', async ({ mount }) => {
        const testId = 'testId';
        const testLabel = 'testLabel';
        const testHelpText = 'testHelpText';
        const testValidationText = 'testValidationText';

        const component = await mount('TextField/TextFieldForTest', {
          helpText: testHelpText,
          id: testId,
          label: testLabel,
          validationText: testValidationText,
        });

        await expect(component).toHaveAttribute('id', `${testId}__label`);
        await expect(component.getByText(testLabel)).toHaveAttribute('id', `${testId}__labelText`);
        await expect(component.getByText(testHelpText)).toHaveAttribute('id', `${testId}__helpText`);
        await expect(component.getByText(testValidationText)).toHaveAttribute('id', `${testId}__validationText`);
        await expect(component.getByRole('textbox')).toHaveAttribute('id', testId);
      });

      test('inputSize styles applied', async ({ mount }) => {
        const inputSize = 5;

        const component = await mount('TextField/TextFieldForTest', {
          inputSize,
        });

        await expect(component).toHaveCSS('--rui-custom-input-size', `${inputSize}`);
      });

      test.describe('pass type into input', () => {
        ([
          'email',
          'number',
          'password',
          'tel',
          'text',
        ] as const).forEach((type) => {
          test(`input type ${type} passed`, async ({ mount }) => {
            const component = await mount('TextField/TextFieldForTest', {
              type,
            });

            await expect(component.locator('input')).toHaveAttribute('type', type);
          });
        });
      });

      test.describe('surrounding text colors', () => {
        const testLabel = 'testLabel';
        const testHelpText = 'testHelpText';
        const testValidationText = 'testValidationText';
        const surroundingTextColor = 'rgb(1, 2, 3)';
        const labelColor = 'rgb(10, 20, 30)';
        const helpTextColor = 'rgb(40, 50, 60)';
        const validationTextColor = 'rgb(70, 80, 90)';
        const disabledSurroundingTextColor = 'rgb(100, 110, 120)';
        const disabledLabelColor = 'rgb(130, 140, 150)';
        const disabledHelpTextColor = 'rgb(160, 170, 180)';
        const disabledValidationTextColor = 'rgb(190, 200, 210)';

        [
          {
            expectedColors: {
              helpText: surroundingTextColor,
              label: surroundingTextColor,
              validationText: surroundingTextColor,
            },
            name: 'surrounding text color only',
            props: { state: 'invalid' },
            themeProperties: {
              '--rui-FormField--invalid--default__surrounding-text-color': surroundingTextColor,
            },
          },
          {
            expectedColors: {
              helpText: helpTextColor,
              label: labelColor,
              validationText: validationTextColor,
            },
            name: 'individual colors take precedence over surrounding text color',
            props: { state: 'invalid' },
            themeProperties: {
              '--rui-FormField--invalid--default__help-text-color': helpTextColor,
              '--rui-FormField--invalid--default__label-color': labelColor,
              '--rui-FormField--invalid--default__surrounding-text-color': surroundingTextColor,
              '--rui-FormField--invalid--default__validation-text-color': validationTextColor,
            },
          },
          {
            expectedColors: {
              helpText: surroundingTextColor,
              label: surroundingTextColor,
              validationText: validationTextColor,
            },
            name: 'single individual color',
            props: { state: 'invalid' },
            themeProperties: {
              '--rui-FormField--invalid--default__surrounding-text-color': surroundingTextColor,
              '--rui-FormField--invalid--default__validation-text-color': validationTextColor,
            },
          },
          {
            expectedColors: {
              helpText: surroundingTextColor,
              label: surroundingTextColor,
              validationText: surroundingTextColor,
            },
            name: 'state colors replace variant colors',
            props: { state: 'invalid' },
            themeProperties: {
              '--rui-FormField--box--outline--default__help-text-color': helpTextColor,
              '--rui-FormField--box--outline--default__label-color': labelColor,
              '--rui-FormField--box--outline--default__validation-text-color': validationTextColor,
              '--rui-FormField--invalid--default__surrounding-text-color': surroundingTextColor,
            },
          },
          {
            expectedColors: {
              helpText: helpTextColor,
              label: labelColor,
              validationText: validationTextColor,
            },
            name: 'variant colors',
            props: {},
            themeProperties: {
              '--rui-FormField--box--outline--default__help-text-color': helpTextColor,
              '--rui-FormField--box--outline--default__label-color': labelColor,
              '--rui-FormField--box--outline--default__validation-text-color': validationTextColor,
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
              state: 'invalid',
            },
            themeProperties: {
              '--rui-FormField--invalid--default__help-text-color': helpTextColor,
              '--rui-FormField--invalid--default__label-color': labelColor,
              '--rui-FormField--invalid--default__validation-text-color': validationTextColor,
              '--rui-FormField--invalid--disabled__help-text-color': disabledHelpTextColor,
              '--rui-FormField--invalid--disabled__label-color': disabledLabelColor,
              '--rui-FormField--invalid--disabled__surrounding-text-color': disabledSurroundingTextColor,
              '--rui-FormField--invalid--disabled__validation-text-color': disabledValidationTextColor,
            },
          },
          {
            expectedColors: {
              helpText: disabledSurroundingTextColor,
              label: disabledSurroundingTextColor,
              validationText: validationTextColor,
            },
            name: 'disabled individual color falls back to its default counterpart',
            props: {
              disabled: true,
              state: 'invalid',
            },
            themeProperties: {
              '--rui-FormField--invalid--default__validation-text-color': validationTextColor,
              '--rui-FormField--invalid--disabled__surrounding-text-color': disabledSurroundingTextColor,
            },
          },
          {
            expectedColors: {
              helpText: helpTextColor,
              label: labelColor,
              validationText: validationTextColor,
            },
            name: 'validation text color without state',
            props: {},
            themeProperties: {
              '--rui-FormField__help-text__color': helpTextColor,
              '--rui-FormField__label__color': labelColor,
              '--rui-FormField__validation-text__color': validationTextColor,
            },
          },
          {
            expectedColors: {
              helpText: helpTextColor,
              label: labelColor,
              validationText: helpTextColor,
            },
            name: 'validation text color defaults to help text color',
            props: {},
            themeProperties: {
              '--rui-FormField__help-text__color': helpTextColor,
              '--rui-FormField__label__color': labelColor,
            },
          },
        ].forEach(({
          expectedColors,
          name,
          props,
          themeProperties,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('TextField/TextFieldForThemeTest', {
              helpText: testHelpText,
              label: testLabel,
              themeProperties,
              validationText: testValidationText,
              ...props,
            });

            await expect(component.getByText(testLabel)).toHaveCSS('color', expectedColors.label);
            await expect(component.getByText(testHelpText)).toHaveCSS('color', expectedColors.helpText);
            await expect(component.getByText(testValidationText))
              .toHaveCSS('color', expectedColors.validationText);
          });
        });
      });

      test('ref', async ({ mount }) => {
        const component = await mount('TextField/TextFieldForRefTest', {
          testRefAttrName: 'test-ref',
          testRefAttrValue: 'test-ref-value',
          type: 'email',
        });

        await expect(component.getByRole('textbox')).toHaveAttribute('test-ref', 'test-ref-value');
      });
    });

    test.describe('functionality', () => {
      test('calls synthetic event onChange() when typing into field', async ({ mount }) => {
        const value = 'testvalue';

        const component = await mount('TextField/TextFieldSpyForTest');

        await component.getByRole('textbox').pressSequentially(value);
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });
    });
  });

  test.describe('formLayout', () => {
    test.describe('visual', () => {
      test('labelWidth:string=100px', async ({ mount }) => {
        const component = await mount('TextField/TextFieldForFormLayoutLabelWidthTests');

        const screenshot = await component.screenshot();
        expect(screenshot).toMatchSnapshot();
      });

      [
        ...propTests.layoutPropTest,
      ].forEach(({
        name,
        onBeforeTest,
        onBeforeSnapshot,
        props,
      }) => {
        test(name, async ({
          mount,
          page,
        }) => {
          if (onBeforeTest) {
            await onBeforeTest(page);
          }

          const component = await mount('TextField/TextFieldForFormLayoutTests', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });
    });
  });

  test.describe('formLayoutCustomField', () => {
    test.describe('visual', () => {
      test('label:hidden', async ({ mount }) => {
        const component = await mount('TextField/TextFieldForFormLayoutCustomFieldTests');

        const screenshot = await component.screenshot();
        expect(screenshot).toMatchSnapshot();
      });
    });
  });
});
