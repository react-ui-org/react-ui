const Path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const StyleLintPlugin = require('stylelint-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const VisualizerPlugin = require('webpack-visualizer-plugin2');

const MAX_DEVELOPMENT_OUTPUT_SIZE = 3400000;
const MAX_PRODUCTION_OUTPUT_SIZE = 470000;

module.exports = (env, argv) => ({
  devtool: argv.mode === 'production'
    ? false
    : 'eval-cheap-module-source-map',
  entry: {
    'docs-custom-properties': Path.join(__dirname, 'src/docsCustomProperties.ts'),
    'react-ui': Path.join(__dirname, 'src/index.ts'),
  },
  externals: {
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
  },
  module: {
    rules: [
      {
        exclude: /node_modules/,
        test: /\.(js|jsx|ts|tsx)$/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              // The Babel environment follows the webpack mode. Without it Babel falls back to `development`,
              // and the automatic JSX runtime then emits `jsxDEV()` calls, which React does not provide
              // in a production build.
              envName: argv.mode,
            },
          },
        ],
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              modules: {
                auto: true, // Enable CSS Modules only for files with `.module.*` extension
                exportLocalsConvention: 'as-is',
                localIdentName: argv.mode === 'production'
                  ? '[hash:base64:8]'
                  : '[name]__[local]__[hash:base64:8]',
                namedExport: false,
              },
            },
          },
          { loader: 'postcss-loader' },
          {
            loader: 'sass-loader',
            options: {
              sassOptions: {
                includePaths: ['node_modules'],
              },
            },
          },
        ],
      },
    ],
  },
  optimization: {
    minimize: argv.mode === 'production',
    minimizer: [new TerserPlugin()],
  },
  output: {
    filename: argv.mode === 'production'
      ? '[name].js'
      : '[name].development.js',
    libraryTarget: 'umd',
    path: Path.join(__dirname, 'src/docs/_assets/generated/'),
  },
  performance: {
    hints: 'error',
    maxAssetSize: argv.mode === 'production'
      ? MAX_PRODUCTION_OUTPUT_SIZE
      : MAX_DEVELOPMENT_OUTPUT_SIZE,
    maxEntrypointSize: argv.mode === 'production'
      ? MAX_PRODUCTION_OUTPUT_SIZE
      : MAX_DEVELOPMENT_OUTPUT_SIZE,
  },
  plugins: [
    new MiniCssExtractPlugin({
      chunkFilename: argv.mode === 'production'
        ? '[id].css'
        : '[id].development.css',
      filename: argv.mode === 'production'
        ? '[name].css'
        : '[name].development.css',
      ignoreOrder: false, // Enable to remove warnings about conflicting order
    }),
    new StyleLintPlugin({
      configFile: 'stylelint.config.mjs',
      files: 'src/**/*.scss',
    }),
    new VisualizerPlugin({
      filename: Path.join('..', '..', '..', '..', 'statistics.html'), // Relative to output.path
    }),
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.scss'],
    modules: ['src', 'node_modules'],
  },
});
