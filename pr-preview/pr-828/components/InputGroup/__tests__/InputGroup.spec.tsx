import {
  expect,
  getSurroundingTextColorPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';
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
});
