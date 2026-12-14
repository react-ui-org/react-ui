/*
 * Both patterns below have an empty prefix, so TypeScript resolves an
 * `*.module.scss` import to whichever declaration comes first. Keep the
 * typed CSS Modules declaration above the untyped `*.scss` one.
 */
declare module '*.module.scss' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

declare module '*.scss';

declare module '*.svg' {
  import type {
    FunctionComponent,
    SVGProps,
  } from 'react';

  // SVGR adds the `title` prop (`titleProp` option)
  const component: FunctionComponent<SVGProps<SVGSVGElement> & { title?: string }>;
  export default component;
}
