import {
  expect,
  getSurroundingTextColorPropTests,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';
import { partialDisabledOptionsPropTest } from './_propTests/partialDisabledOptionsPropTest';

const options = [
  {
    disabled: false,
    key: 'customKey1',
    label: 'customLabel1',
    value: 'customValue1',
  },
  {
    disabled: false,
    key: 'customKey2',
    label: 'customLabel2',
    value: 'customValue2',
  },
  {
    disabled: false,
    label: 'customLabel3',
    value: 'customValue3',
  },
];

test.describe('Radio', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...propTests.defaultComponentPropTest,
        ...propTests.helpTextAndValidationTextPropTest,
        ...propTests.isLabelVisiblePropTest,
        ...propTests.labelPropTest,
        ...propTests.layoutPropTest,
        ...propTests.renderAsRequiredPropTest,
        ...propTests.requiredPropTest,
        ...mixPropTests([
          propTests.disabledPropTest,
          propTests.statePropTest,
          propTests.validationTextPropTest,
        ]),
        ...mixPropTests([
          propTests.requiredPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          propTests.renderAsRequiredPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          partialDisabledOptionsPropTest,
          propTests.statePropTest,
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

          const component = await mount('Radio/RadioForTest', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });

      [
        ...propTests.checkInputLargeBoxHeightPropTest,
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.helpTextAndValidationTextPropTest,
        ]),
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.isLabelVisiblePropTest,
        ]),
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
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

          const component = await mount('Radio/RadioForThemeTest', props);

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
        const radioId = 'radioId';
        const label = 'radioLabel';

        const component = await mount('Radio/RadioForTest', {
          id: radioId,
          label,
          options,
        });

        await expect(component).toHaveAttribute('id', radioId);
        await expect(component.getByText(label).first()).toHaveAttribute('id', `${radioId}__label`);
        await expect(component.getByText(label).last()).toHaveAttribute('id', `${radioId}__displayLabel`);
        await expect(component.getByText(options[0].label)).toHaveAttribute('id', `${radioId}__item__${options[0].key}__labelText`);
        await expect(component.getByText(options[1].label)).toHaveAttribute('id', `${radioId}__item__${options[1].key}__labelText`);
        await expect(component.getByText(options[2].label)).toHaveAttribute('id', `${radioId}__item__${options[2].value}__labelText`);
        await expect(component.locator(`input[id=${radioId}__item__${options[0].key}]`)).not.toBeEmpty();
        await expect(component.locator(`input[id=${radioId}__item__${options[1].key}]`)).not.toBeEmpty();
        await expect(component.locator(`input[id=${radioId}__item__${options[2].value}]`)).not.toBeEmpty();
        await expect(component.locator(`label[id=${radioId}__item__${options[0].key}__label]`)).not.toBeEmpty();
        await expect(component.locator(`label[id=${radioId}__item__${options[1].key}__label]`)).not.toBeEmpty();
        await expect(component.locator(`label[id=${radioId}__item__${options[2].value}__label]`)).not.toBeEmpty();
      });

      test.describe('surrounding text colors', () => {
        const testLabel = 'testLabel';
        const testHelpText = 'testHelpText';
        const testValidationText = 'testValidationText';

        getSurroundingTextColorPropTests('check').forEach(({
          expectedColors,
          name,
          props,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('Radio/RadioForThemeTest', {
              helpText: testHelpText,
              label: testLabel,
              options,
              validationText: testValidationText,
              ...props,
            });

            await expect(component.getByText(testLabel).last()).toHaveCSS('color', expectedColors.label);
            await expect(component.getByText(options[0].label)).toHaveCSS('color', expectedColors.label);
            await expect(component.getByText(testHelpText)).toHaveCSS('color', expectedColors.helpText);
            await expect(component.getByText(testValidationText))
              .toHaveCSS('color', expectedColors.validationText);
          });
        });

        test('state colors are kept on hover', async ({ mount }) => {
          const stateSurroundingTextColor = 'rgb(11, 12, 13)';

          const component = await mount('Radio/RadioForThemeTest', {
            helpText: testHelpText,
            label: testLabel,
            options,
            state: 'invalid',
            themeProperties: {
              '--rui-FormField--check--default__label-color': 'rgb(10, 20, 30)',
              '--rui-FormField--check--default__surrounding-text-color': 'rgb(1, 2, 3)',
              '--rui-FormField--invalid--default__surrounding-text-color': stateSurroundingTextColor,
            },
            validationText: testValidationText,
          });

          await component.getByText(options[0].label).hover();

          await expect(component.getByText(testLabel).last()).toHaveCSS('color', stateSurroundingTextColor);
          await expect(component.getByText(options[0].label)).toHaveCSS('color', stateSurroundingTextColor);
          await expect(component.getByText(testHelpText)).toHaveCSS('color', stateSurroundingTextColor);
          await expect(component.getByText(testValidationText)).toHaveCSS('color', stateSurroundingTextColor);
        });
      });

      test.describe('input taller than the line', () => {
        [
          {
            ...propTests.checkInputLargeBoxHeightPropTest[0],
            expectedTapTargetTop: '2px',
          },
        ].forEach(({
          expectedTapTargetTop,
          name,
          props,
        }) => {
          test(`tap target is centered on the input with ${name}`, async ({ mount }) => {
            const component = await mount('Radio/RadioForThemeTest', {
              ...props,
            });

            expect(await component.locator('label').first().evaluate(
              (element) => window.getComputedStyle(element, '::before').top,
            )).toBe(expectedTapTargetTop);
          });
        });

        [
          ...propTests.checkInputBoxHeightPropTest,
          ...propTests.checkInputLargeBoxHeightPropTest,
        ].forEach(({
          name,
          props,
        }) => {
          test(`first line of the label is centered on the input with ${name}`, async ({ mount }) => {
            const component = await mount('Radio/RadioForThemeTest', {
              ...props,
            });
            const inputBox = await component.locator('input').first().boundingBox();
            const lineCenter = await component.getByText('label1', { exact: true }).evaluate((element) => {
              const range = document.createRange();
              range.selectNodeContents(element.firstChild!);
              const firstLine = range.getClientRects()[0];

              return firstLine.top + (firstLine.height / 2);
            });

            expect(inputBox).not.toBeNull();
            expect(Math.abs(inputBox!.y + (inputBox!.height / 2) - lineCenter)).toBeLessThanOrEqual(1);
          });
        });
      });

      test.describe('input size', () => {
        [
          {
            expectedSize: '20px',
            name: 'takes the size shared by check fields',
            themeProperties: {
              '--rui-FormField--check__input__size': '20px',
            },
          },
          {
            expectedSize: '30px',
            name: 'takes its own size over the shared one',
            themeProperties: {
              '--rui-FormField--check__input--radio__size': '30px',
              '--rui-FormField--check__input__size': '20px',
            },
          },
        ].forEach(({
          expectedSize,
          name,
          themeProperties,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('Radio/RadioForThemeTest', {
              themeProperties,
            });
            const input = component.getByRole('radio').first();

            await expect(input).toHaveCSS('height', expectedSize);
            await expect(input).toHaveCSS('width', expectedSize);
          });
        });
      });
    });

    test.describe('functionality', () => {
      test('calls synthetic event onChange()', async ({ mount }) => {
        const component = await mount('Radio/RadioSpyForTest', {
          options,
        });

        await component.getByText(options[1].label).click({ force: true });
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });
      test('check on space press when focused', async ({ mount }) => {
        const testId = 'testId';

        const component = await mount('Radio/RadioSpyForTest', {
          id: testId,
          options,
        });

        const input = component.locator(`input[id=${testId}__item__${options[1].key}]`);
        await input.focus();
        await input.press('Space');
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });
    });
  });

  test.describe('formLayout', () => {
    test.describe('visual', () => {
      test('labelWidth:string=100px', async ({ mount }) => {
        const component = await mount('Radio/RadioForFormLayoutLabelWidthTests');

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

          const component = await mount('Radio/RadioForFormLayoutTests', props);

          if (onBeforeSnapshot) {
            await onBeforeSnapshot(page, component);
          }

          const screenshot = await component.screenshot();
          expect(screenshot).toMatchSnapshot();
        });
      });

      [
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.helpTextAndValidationTextPropTest,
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

          const component = await mount('Radio/RadioForFormLayoutThemeTests', props);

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
