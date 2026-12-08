// Limits of the production build. Raise them only when the growth of the output is expected.
const MAX_ASSET_SIZE_BYTES = 370000;
const MAX_ENTRYPOINT_SIZE_BYTES = 470000;

/** @typedef {import('webpack').Configuration['performance']} WebpackPerformanceConfig */

/**
 * @param {Environment} environment
 * @returns {WebpackPerformanceConfig}
 */
export const performanceConfig = (environment) => ({
  hints: environment.WEBPACK_MODE === 'production'
    ? 'error'
    : false,
  maxAssetSize: MAX_ASSET_SIZE_BYTES,
  maxEntrypointSize: MAX_ENTRYPOINT_SIZE_BYTES,
});
