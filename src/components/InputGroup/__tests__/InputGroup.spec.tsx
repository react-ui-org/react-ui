import {
  expect,
  getSurroundingTextColorPropTests,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';
import {
  checkFieldCheckedPropTest,
  checkFieldChildrenPropTest,
  checkFieldFocusPropTest,
  checkFieldPositionPropTest,
  checkFieldStatePropTest,
} from './_propTests/checkFieldPropTest';
import { childrenPropTest } from './_propTests/childrenPropTest';
import { mixedStatesPropTest } from './_propTests/mixedStatesPropTest';
import { validationTextsPropTest } from './_propTests/validationTextsPropTest';
import { statePropTest } from './_propTests/statePropTest';

test.describe('InputGroup', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...propTests.defaultComponentPropTest,
        ...childrenPropTest,
        ...propTests.disabledPropTest,
        ...propTests.isLabelVisiblePropTest,
        ...propTests.layoutPropTest,
        ...propTests.requiredPropTest,
        ...propTests.sizePropTest,
        ...validationTextsPropTest,
        ...statePropTest,
        ...mixedStatesPropTest,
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

          const hasInputProps = Object.keys(props).some((key) => key.includes('inputProps'));

          const component = await mount(
            hasInputProps
              ? 'InputGroup/InputGroupWithCustomInputPropsForTest'
              : 'InputGroup/InputGroupForTest',
            props,
          );

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });

      [
        ...mixPropTests([
          checkFieldChildrenPropTest,
          propTests.sizePropTest,
        ]),
        ...checkFieldPositionPropTest,
        ...mixPropTests([
          checkFieldChildrenPropTest.filter(({ props }) => props.sibling === 'button'),
          propTests.disabledPropTest,
          checkFieldCheckedPropTest,
        ]),
        ...mixPropTests([
          checkFieldChildrenPropTest,
          propTests.layoutPropTest,
        ]),
        ...mixPropTests([
          checkFieldChildrenPropTest,
          checkFieldStatePropTest,
        ]),
        ...checkFieldFocusPropTest,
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

          const component = await mount('InputGroup/InputGroupWithCheckFieldForTest', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });
    });

    test.describe('non-visual', () => {
      test('pass custom id', async ({ mount }) => {
        const id = 'custom-id';
        const label = 'custom-label';

        const component = await mount('InputGroup/InputGroupForTest', {
          helpTexts: ['Help text.'],
          id,
          isLabelVisible: true,
          label,
          validationTexts: ['Validation text.'],
        });

        await expect(component).toHaveAttribute('id', id);
        await expect(component.getByText(label).first()).toHaveAttribute('id', `${id}__label`);
        await expect(component.getByText(label).last()).toHaveAttribute('id', `${id}__displayLabel`);
        await expect(component.locator(`div[id=${id}__group]`)).not.toBeEmpty();
        await expect(component.getByRole('list').first()).toHaveAttribute('id', `${id}__helpTexts`);
        await expect(component.getByRole('list').last()).toHaveAttribute('id', `${id}__validationTexts`);
      });

      test.describe('check fields', () => {
        [
          'checkbox',
          'toggle',
        ].forEach((checkField) => {
          test(`${checkField} hides its texts and takes disabled state and size from the group`, async ({ mount }) => {
            const component = await mount('InputGroup/InputGroupWithCheckFieldForTest', {
              checkField,
              disabled: true,
              sibling: 'button',
              size: 'large',
            });
            const input = component.getByRole('checkbox', {
              exact: true,
              name: 'Check label',
            });
            const inputBox = await input.boundingBox();
            const buttonBox = await component.getByRole('button').boundingBox();

            await expect(input).toHaveAttribute('disabled');
            await expect(component.getByText('Check label')).toHaveCSS('position', 'absolute');
            await expect(component.getByText('Help text')).toHaveCount(0);
            await expect(component.getByText('Validation text')).toHaveCount(0);
            expect(inputBox).not.toBeNull();
            expect(buttonBox).not.toBeNull();
            expect(inputBox!.height).toBeCloseTo(buttonBox!.height, 0);
            expect(inputBox!.y).toBeCloseTo(buttonBox!.y, 0);
          });

          test(`${checkField} leaves no space below it when wrapped in another element`, async ({ mount }) => {
            const component = await mount('InputGroup/InputGroupWithCheckFieldForTest', {
              checkField,
              isCheckFieldWrapped: true,
              sibling: 'button',
            });
            const inputBox = await component.getByRole('checkbox', {
              exact: true,
              name: 'Check label',
            }).boundingBox();
            const wrapperBox = await component.locator('#check-field-wrapper').boundingBox();

            expect(inputBox).not.toBeNull();
            expect(wrapperBox).not.toBeNull();
            expect(wrapperBox!.height).toBeCloseTo(inputBox!.height, 0);
          });

          test(`${checkField} is as tall as box fields of the group whatever its size custom properties`, async ({
            mount,
          }) => {
            const component = await mount('InputGroup/InputGroupWithCheckFieldForThemeTest', {
              checkField,
              sibling: 'textField',
              size: 'small',
              themeProperties: {
                '--rui-FormField--check__input--checkbox__size': '13px',
                '--rui-FormField--check__input--toggle__size': '13px',
                '--rui-FormField--check__input__size': '13px',
              },
            });
            const inputBox = await component.getByRole('checkbox', {
              exact: true,
              name: 'Check label',
            }).boundingBox();
            const textFieldBox = await component.getByRole('textbox').boundingBox();

            expect(inputBox).not.toBeNull();
            expect(textFieldBox).not.toBeNull();
            expect(inputBox!.height).toBeCloseTo(textFieldBox!.height, 0);
          });

          test(`${checkField} hidden label takes up no space`, async ({ mount }) => {
            const longLabel = 'A label much longer than the container of the group';
            const component = await mount('InputGroup/InputGroupWithCheckFieldInNarrowContainerForTest', {
              checkField,
              inputProps: { label: longLabel },
              isLabelVisible: false,
              sibling: 'none',
            });

            await expect(component.getByRole('checkbox', {
              exact: true,
              name: longLabel,
            })).toBeAttached();
            expect(await component.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
          });
        });
      });

      test.describe('surrounding text colors', () => {
        const testLabel = 'testLabel';
        const testHelpText = 'testHelpText';
        const testValidationText = 'testValidationText';

        getSurroundingTextColorPropTests('custom', { inputProps: { state: 'invalid' } }).forEach(({
          expectedColors,
          name,
          props,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('InputGroup/InputGroupForThemeTest', {
              helpTexts: [testHelpText],
              isLabelVisible: true,
              label: testLabel,
              validationTexts: [testValidationText],
              ...props,
            });

            await expect(component.getByText(testLabel).last()).toHaveCSS('color', expectedColors.label);
            await expect(component.getByText(testHelpText)).toHaveCSS('color', expectedColors.helpText);
            await expect(component.getByText(testValidationText))
              .toHaveCSS('color', expectedColors.validationText);
          });
        });
      });
    });

    test.describe('functionality', () => {
      test('return null when no children provided', async ({ mount }) => {
        const component = await mount('InputGroup/InputGroupWithoutChildrenForTest');

        await expect(component).toBeEmpty();
      });
    });
  });

  test.describe('formLayout', () => {
    test.describe('visual', () => {
      [
        ...mixPropTests([
          checkFieldChildrenPropTest,
          propTests.layoutPropTest,
        ]),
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

          const component = await mount('InputGroup/InputGroupWithCheckFieldForFormLayoutTests', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });
    });
  });
});
