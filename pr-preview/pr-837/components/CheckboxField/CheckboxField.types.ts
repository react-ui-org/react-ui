import type {
  InputHTMLAttributes,
  ReactNode,
} from 'react';
import type {
  LabelPosition,
  State,
} from '../../types';

export type CheckboxFieldLabelPosition = LabelPosition;

/**
 * Props of the `CheckboxField` component.
 */
export type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /**
   * If `true`, the input will be disabled.
   */
  disabled?: boolean;
  /**
   * Optional help text.
   *
   * Help text is never rendered when the component is placed into `InputGroup`.
   * If a help text is needed, it must be defined on the `InputGroup` component instead.
   */
  helpText?: ReactNode;
  /**
   * ID of the `<input>` HTML element.
   *
   * Also serves as base for ids of nested elements:
   * * `<ID>__label`
   * * `<ID>__labelText`
   * * `<ID>__helpText`
   * * `<ID>__validationText`
   */
  id?: string;
  /**
   * If `false`, the label will be visually hidden (but remains accessible by assistive
   * technologies).
   *
   * Automatically set to `false` when the component is rendered within `InputGroup` component.
   */
  isLabelVisible?: boolean;
  /**
   * Checkbox field label.
   */
  label: ReactNode;
  /**
   * Placement of the label relative to the input.
   */
  labelPosition?: CheckboxFieldLabelPosition;
  /**
   * If `true`, the input will be rendered as if it was required.
   */
  renderAsRequired?: boolean;
  /**
   * If `true`, the input will be made and rendered as required, regardless of the `renderAsRequired` prop.
   */
  required?: boolean;
  /**
   * Alter the field to reflect the state of its data, e.g. a validation result or a change
   * against the saved value.
   */
  state?: State;
  /**
   * Validation message to be displayed.
   *
   * Validation text is never rendered when the component is placed into `InputGroup`.
   * If a validation text is needed, it must be defined on the `InputGroup` component instead.
   */
  validationText?: ReactNode;
};
