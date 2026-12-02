# 10. State collection

Status: Proposed

## Context

Form fields take `validationState` with the values `valid`, `invalid` and
`warning`. [#723][723] asks for a `changed` state: the value differs from the
saved one.

Projects using React UI already work around the missing state:

- `valid` is never used.
- `warning` is repurposed to mean "changed", which makes it unusable for real
  warnings in the same app.
- Projects define their own state type and map it to `validationState` for
  fields and to `color` for containers, because nothing relates the two.
- Every project already decides that `invalid` wins over `changed` before the
  value reaches React UI.

`validationState` is also an outlier. It is an undocumented list hand-written in
nine components, not one of the [collections][collections].

## Decision

We add a **State** collection with the values `valid`, `invalid`, `warning` and
`changed`, and rename the form field prop `validationState` to `state`.

State is not a colour collection. `color` says what a component should look
like and is the author's choice. `state` says what condition the data is in and
follows from the data. That is why `changed` gets its own colour token but does
not join the Feedback colours: `<Alert color="changed">` would mean nothing.

`changed` is fuchsia (`#b5179e`). The blues are taken by `primary`, `selected`,
`info` and `note`. Fuchsia sits between `help` and `danger`, far enough from
both, and passes WCAG AA contrast on white.

Each state maps to a colour in one place:

```scss
--rui-color-state-valid: var(--rui-color-feedback-success);
--rui-color-state-invalid: var(--rui-color-feedback-danger);
--rui-color-state-warning: var(--rui-color-feedback-warning);
--rui-color-state-changed: #b5179e;
```

A component shows one state at a time. Data can be changed and invalid at once,
but the consuming app decides which one to show. Where React UI has to pick one
itself, such as `InputGroup` summarising its fields, it uses what matters most
to the user:

1. `invalid`: the user must act before continuing.
2. `warning`: the user should know something may break.
3. `changed`: no action needed, but the user wants to see what they edited.
4. `valid`

We do not reuse `valid` for changed data. `valid` is a validation result,
`changed` is a comparison with the saved value, and a form that confirms valid
input would look the same as a form with unsaved edits.

Components that already have `color`, such as `Badge`, `Card` and `Modal`, get
`state` too ([#794][794]), and they need both. `color` gives the component a
meaning that doesn't depend on data, e.g. a warning before a destructive
action. `state` shows the condition of the data the component represents, e.g.
a count of changed values or an edited record. When both are set, `state` takes
precedence and the colour is not applied at all, so the component looks the
same as with `state` alone.

## Consequences

- Breaking change: `validationState` is removed, not deprecated. We have no
  deprecation mechanism, and wrapper libraries can absorb the rename.
- Theme overrides keep working, because the `--rui-FormField--<STATE>--*` token
  names do not change.
- Projects that repurposed `warning` can drop the override and use `changed`.
- `warning` now exists both as a state and as a Feedback colour. The docs need
  to explain the difference.
- [#711][711] and [#712][712] rework the same code and docs. They land as
  separate commits in the same release, so consumers migrate once.
- `Badge`, `Card` and `Modal` adopt the collection in [#809][809]. Other
  data-bearing components can follow the same way.

## Alternatives considered

- **A new `validationState` value.** The prop name would be wrong, since
  `changed` is not a validation result.
- **A separate `changed` prop.** React UI would own the precedence consumers
  already decide, and two props would interact in hidden ways.
- **A generic `color` prop ([#721][721]).** Consumers would keep mapping meaning
  to colour themselves.
- **States as values of `color` on non-form components**, e.g.
  `<Card color="changed">`. One prop would mix the author's choice with the
  condition of data, which is what this decision separates. In one prop,
  `warning` would mean two different things and `invalid` and `danger` would be
  two names for almost the same look. `changed` would be a colour that makes
  sense only for some components. Form fields would still use `state`, so the
  same data would need a different prop depending on the component.
- **`color` and `state` that cannot be combined.** Types would have to forbid
  the combination in every such component and in every wrapper that passes
  both props through. A precedence rule gives the same result and is easier to
  use and to document.

Other design systems we reviewed (Material UI, Atlassian, Carbon, Spectrum,
Polaris, Fluent UI, Primer, Ant Design, Chakra UI, Radix Themes and Spirit)
keep validation in separate props on form fields. On other components, they
show the condition of data through their single colour or tone prop, mapped to
feedback colours, and none of them has a visual `changed` state. React UI keeps
the two concepts apart on all components instead, because `changed` has no
feedback colour to map to.

[711]: https://github.com/react-ui-org/react-ui/issues/711
[712]: https://github.com/react-ui-org/react-ui/issues/712
[721]: https://github.com/react-ui-org/react-ui/issues/721
[723]: https://github.com/react-ui-org/react-ui/issues/723
[794]: https://github.com/react-ui-org/react-ui/issues/794
[809]: https://github.com/react-ui-org/react-ui/pull/809
[collections]: ../src/docs/foundation/collections.md
