/** @typedef {import('webpack').Configuration['externals']} WebpackExternalsConfig */

/**
 * @returns {WebpackExternalsConfig}
 */
export const externalsConfig = () => ({
  react: {
    amd: 'react',
    commonjs: 'react',
    commonjs2: 'react',
    root: 'React',
    umd: 'react',
  },
  'react-dom': {
    amd: 'react-dom',
    commonjs: 'react-dom',
    commonjs2: 'react-dom',
    root: 'ReactDOM',
    umd: 'react-dom',
  },
  // The JSX runtime must come from the React of the app, a bundled copy would only work with
  // the React version it was taken from. React does not provide it as a global, so the docs
  // define `ReactJSXRuntime` themselves, see `src/docs/_assets/js/reactJsxRuntime.js`.
  'react/jsx-dev-runtime': {
    amd: 'react/jsx-dev-runtime',
    commonjs: 'react/jsx-dev-runtime',
    commonjs2: 'react/jsx-dev-runtime',
    root: 'ReactJSXRuntime',
    umd: 'react/jsx-dev-runtime',
  },
  'react/jsx-runtime': {
    amd: 'react/jsx-runtime',
    commonjs: 'react/jsx-runtime',
    commonjs2: 'react/jsx-runtime',
    root: 'ReactJSXRuntime',
    umd: 'react/jsx-runtime',
  },
});
