import {
  expect,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';

test.describe('CheckboxField', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...propTests.defaultComponentPropTest,
        ...propTests.helpTextAndValidationTextPropType,
        ...propTests.isLabelVisiblePropTest,
        ...propTests.labelPositionPropTest,
        ...propTests.labelPropTest,
        ...propTests.renderAsRequiredPropTest,
        ...mixPropTests([
          propTests.disabledPropTest,
          propTests.checkedPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          propTests.checkedPropTest,
          propTests.requiredPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          propTests.checkedPropTest,
          propTests.renderAsRequiredPropTest,
          propTests.statePropTest,
        ]),
        ...mixPropTests([
          propTests.checkedPropTest,
          propTests.requiredPropTest,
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

          const component = await mount('CheckboxField/CheckboxFieldForTest', props);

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
          propTests.checkedPropTest,
        ]),
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.helpTextAndValidationTextPropType,
        ]),
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.isLabelVisiblePropTest,
        ]),
        ...mixPropTests([
          propTests.checkInputBoxHeightPropTest,
          propTests.labelPositionPropTest,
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

          const component = await mount('CheckboxField/CheckboxFieldForThemeTest', props);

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
        const idValue = 'checkbox-id';
        const label = 'checkbox-label';
        const helpText = 'checkbox-helpText';
        const validationText = 'checkbox-validationText';

        const component = await mount('CheckboxField/CheckboxFieldForTest', {
          helpText,
          id: idValue,
          label,
          validationText,
        });

        await expect(component.getByRole('checkbox')).toHaveAttribute('id', idValue);
        await expect(component).toHaveAttribute('id', `${idValue}__label`);
        await expect(component.getByText(label)).toHaveAttribute('id', `${idValue}__labelText`);
        await expect(component.getByText(helpText)).toHaveAttribute('id', `${idValue}__helpText`);
        await expect(component.getByText(validationText)).toHaveAttribute('id', `${idValue}__validationText`);
      });

      test('ref', async ({ mount }) => {
        const component = await mount('CheckboxField/CheckboxFieldForRefTest', {
          testRefAttrName: 'test-ref',
          testRefAttrValue: 'test-ref-value',
        });

        await expect(component.getByRole('checkbox')).toHaveAttribute('test-ref', 'test-ref-value');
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
            const component = await mount('CheckboxField/CheckboxFieldForThemeTest', {
              label: 'test-label',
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
            const component = await mount('CheckboxField/CheckboxFieldForThemeTest', {
              label: 'test-label',
              ...props,
            });
            const inputBox = await component.locator('input').first().boundingBox();
            const lineCenter = await component.getByText('test-label', { exact: true }).evaluate((element) => {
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
              '--rui-FormField--check__input--checkbox__size': '30px',
              '--rui-FormField--check__input__size': '20px',
            },
          },
        ].forEach(({
          expectedSize,
          name,
          themeProperties,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('CheckboxField/CheckboxFieldForThemeTest', {
              themeProperties,
            });
            const input = component.getByRole('checkbox').first();

            await expect(input).toHaveCSS('height', expectedSize);
            await expect(input).toHaveCSS('width', expectedSize);
          });
        });
      });

      test('hidden label takes up no space', async ({ mount }) => {
        const longLabel = 'A label much longer than the container of the field';
        const component = await mount('CheckboxField/CheckboxFieldInNarrowContainerForTest', {
          isLabelVisible: false,
          label: longLabel,
        });

        await expect(component.getByRole('checkbox', {
          exact: true,
          name: longLabel,
        })).toBeAttached();
        expect(await component.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
      });
    });

    test.describe('functionality', () => {
      test('calls synthetic event onChange()', async ({ mount }) => {
        const component = await mount('CheckboxField/CheckboxFieldSpyForTest');

        await component.getByRole('checkbox').click({ force: true });
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });

      test('check on space press when focused', async ({ mount }) => {
        const component = await mount('CheckboxField/CheckboxFieldForTest');

        const input = component.getByRole('checkbox');
        await input.focus();
        await input.press('Space');
        await expect(input).toBeChecked();
      });
    });
  });

  test.describe('formLayout', () => {
    test.describe('visual', () => {
      test('labelWidth:string=100px', async ({ mount }) => {
        const component = await mount('CheckboxField/CheckboxForFormLayoutLabelWidthTests');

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

          const component = await mount('CheckboxField/CheckboxForFormLayoutTests', props);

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
          propTests.helpTextAndValidationTextPropType,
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

          const component = await mount('CheckboxField/CheckboxForFormLayoutThemeTests', props);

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
