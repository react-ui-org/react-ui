import {
  expect,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';

test.describe('Toggle', () => {
  test.describe('base', () => {
    test.describe('visual', () => {
      [
        ...propTests.defaultComponentPropTest,
        ...propTests.helpTextAndValidationTextPropTest,
        ...propTests.isLabelVisiblePropTest,
        ...propTests.labelPositionPropTest,
        ...propTests.labelPropTest,
        ...propTests.renderAsRequiredPropTest,
        ...propTests.requiredPropTest,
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
          propTests.disabledPropTest,
          propTests.checkedPropTest,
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

          const component = await mount('Toggle/ToggleForTest', props);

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
          propTests.helpTextAndValidationTextPropTest,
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

          const component = await mount('Toggle/ToggleForThemeTest', props);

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

        const component = await mount('Toggle/ToggleForTest', {
          helpText: testHelpText,
          id: testId,
          label: testLabel,
          validationText: testValidationText,
        });

        await expect(component).toHaveAttribute('id', `${testId}__label`);
        await expect(component.getByText(testLabel)).toHaveAttribute('id', `${testId}__labelText`);
        await expect(component.getByText(testHelpText)).toHaveAttribute('id', `${testId}__helpText`);
        await expect(component.getByText(testValidationText)).toHaveAttribute('id', `${testId}__validationText`);
        await expect(component.getByRole('checkbox')).toHaveAttribute('id', testId);
      });

      test('ref', async ({ mount }) => {
        const component = await mount('Toggle/ToggleForRefTest', {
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
            const component = await mount('Toggle/ToggleForThemeTest', {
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
            const component = await mount('Toggle/ToggleForThemeTest', {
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
            expectedHeight: '20px',
            expectedWidth: '40px',
            name: 'takes the size shared by check fields and keeps proportions',
            themeProperties: {
              '--rui-FormField--check__input__size': '20px',
            },
          },
          {
            expectedHeight: '30px',
            expectedWidth: '60px',
            name: 'takes its own size over the shared one and keeps proportions',
            themeProperties: {
              '--rui-FormField--check__input--toggle__size': '30px',
              '--rui-FormField--check__input__size': '20px',
            },
          },
          {
            expectedHeight: '20px',
            expectedWidth: '50px',
            name: 'takes width from aspect ratio',
            themeProperties: {
              '--rui-FormField--check__input--toggle__aspect-ratio': '2.5',
              '--rui-FormField--check__input__size': '20px',
            },
          },
        ].forEach(({
          expectedHeight,
          expectedWidth,
          name,
          themeProperties,
        }) => {
          test(name, async ({ mount }) => {
            const component = await mount('Toggle/ToggleForThemeTest', { themeProperties });
            const input = component.getByRole('checkbox');

            await expect(input).toHaveCSS('height', expectedHeight);
            await expect(input).toHaveCSS('width', expectedWidth);
          });
        });
      });

      test('hidden label takes up no space', async ({ mount }) => {
        const longLabel = 'A label much longer than the container of the field';
        const component = await mount('Toggle/ToggleInNarrowContainerForTest', {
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
      test('calls synthetic event onChange() on toggling', async ({ mount }) => {
        const component = await mount('Toggle/ToggleSpyForTest');

        await component.getByRole('checkbox').click({ force: true });
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });

      test('toggle on space press', async ({ mount }) => {
        const component = await mount('Toggle/ToggleSpyForTest');

        const input = component.getByRole('checkbox');
        await input.focus();
        await input.press('Space');
        await expect.poll(() => component.getSpyValue('onChange')).toContain(true);
      });
    });
  });

  test.describe('formLayout', () => {
    test.describe('visual', () => {
      test('labelWidth:string=100px', async ({ mount }) => {
        const component = await mount('Toggle/ToggleForFormLayoutLabelWidthTests');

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

          const component = await mount('Toggle/ToggleForFormLayoutTests', props);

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

          const component = await mount('Toggle/ToggleForFormLayoutThemeTests', props);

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
