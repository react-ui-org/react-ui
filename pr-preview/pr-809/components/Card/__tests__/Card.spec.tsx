import {
  expect,
  mixPropTests,
  propTests,
  test,
} from '../../../../tests/playwright';
import { colorWithStatePropTest } from './_propTests/colorWithStatePropTest';
import { densePropTest } from './_propTests/densePropTest';

test.describe('Card', () => {
  test.describe('visual', () => {
    [
      ...propTests.defaultComponentPropTest,
      ...densePropTest,
      ...mixPropTests([
        propTests.disabledPropTest,
        propTests.feedbackColorPropTest,
      ]),
      ...propTests.raisedPropTest,
      ...mixPropTests([
        propTests.disabledPropTest,
        propTests.statePropTest,
      ]),
      ...mixPropTests([
        colorWithStatePropTest,
        propTests.disabledPropTest,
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

        const component = await mount('Card/CadForTest', props);

        if (onBeforeSnapshot) {
          await onBeforeSnapshot(page, component);
        }

        const screenshot = await component.screenshot();
        expect(screenshot).toMatchSnapshot();
      });
    });

    test.describe('composition', () => {
      /**
       * Card with body and footer is omitted from composition section, because
       * it is included in base visual tests.
       */
      test.describe('onlyBody', () => {
        [
          ...propTests.defaultComponentPropTest,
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

            const component = await mount('Card/CardOnlyWithBodyForTest', props);

            if (onBeforeSnapshot) {
              await onBeforeSnapshot(page, component);
            }

            const screenshot = await component.screenshot({ animations: 'disabled' });
            expect(screenshot).toMatchSnapshot();
          });
        });
      });

      test.describe('scrollView', () => {
        [
          ...propTests.defaultComponentPropTest,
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

            const component = await mount('Card/CadWithScrollableForTest', props);

            if (onBeforeSnapshot) {
              await onBeforeSnapshot(page, component);
            }

            const screenshot = await component.screenshot({ animations: 'disabled' });
            expect(screenshot).toMatchSnapshot();
          });
        });
      });
    });
  });

  test.describe('non-visual', () => {
    test('id', async ({ mount }) => {
      const id = 'test-id';

      const component = await mount('Card/CadForTest', {
        id,
      });

      await expect(component.locator(`div[id=${id}]`)).toHaveAttribute('id', id);
    });
  });
});
