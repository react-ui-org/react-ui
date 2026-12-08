// The React UI bundle imports `react/jsx-runtime` (production) or `react/jsx-dev-runtime`
// (development), which React does not provide as a global like `React`. In the docs, React is
// loaded as a global, so the JSX runtime is provided here, built on `React.createElement`.
// `jsxs` gets static children as an array, so they are passed as separate arguments like in
// classic JSX, which does not require keys for them.
/* global React -- The docs load React as a global */
(() => {
  const toArgs = (props, key) => {
    const {
      children,
      ...config
    } = props;
    if (key !== undefined) {
      config.key = key;
    }
    return [config, children];
  };

  const jsx = (type, props, key) => {
    const [config, children] = toArgs(props, key);
    return children === undefined
      ? React.createElement(type, config)
      : React.createElement(type, config, children);
  };

  const jsxs = (type, props, key) => {
    const [config, children] = toArgs(props, key);
    return React.createElement(type, config, ...children);
  };

  window.ReactJSXRuntime = {
    Fragment: React.Fragment,
    jsx,
    jsxDEV: (type, props, key, isStaticChildren) => (
      isStaticChildren ? jsxs(type, props, key) : jsx(type, props, key)
    ),
    jsxs,
  };
})();
