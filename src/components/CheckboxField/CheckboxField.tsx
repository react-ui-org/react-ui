import React, { useContext } from 'react';
import { withGlobalProps } from '../../providers/globalProps';
import { classNames } from '../../helpers/classNames/classNames';
import { transferProps } from '../../helpers/transferProps';
import { getRootSizeClassName } from '../_helpers/getRootSizeClassName';
import { getRootStateClassName } from '../_helpers/getRootStateClassName';
import { resolveContextOrProp } from '../_helpers/resolveContextOrProp';
import { FormLayoutContext } from '../FormLayout/FormLayoutContext';
import { InputGroupContext } from '../InputGroup/InputGroupContext';
import styles from './CheckboxField.module.scss';
import type { CheckboxFieldProps } from './CheckboxField.types';

export const CheckboxField = React.forwardRef<HTMLInputElement, CheckboxFieldProps>(({
  disabled = false,
  helpText,
  id,
  isLabelVisible = true,
  label,
  labelPosition = 'after',
  renderAsRequired = false,
  required = false,
  state,
  validationText,
  ...restProps
}, ref) => {
  const formLayoutContext = useContext(FormLayoutContext);
  const inputGroupContext = useContext(InputGroupContext);
  const isDisabled = resolveContextOrProp(inputGroupContext && inputGroupContext.disabled, disabled);

  return (
    <label
      className={classNames(
        styles.root,
        (formLayoutContext && !inputGroupContext) && styles.isRootInFormLayout,
        formLayoutContext && formLayoutContext.layout === 'horizontal'
          ? styles.isRootLayoutHorizontal
          : styles.isRootLayoutVertical,
        inputGroupContext && styles.isRootGrouped,
        labelPosition === 'before' && styles.hasRootLabelBefore,
        isDisabled && styles.isRootDisabled,
        (renderAsRequired || required) && styles.isRootRequired,
        getRootSizeClassName(styles, inputGroupContext ? inputGroupContext.size : undefined),
        getRootStateClassName(styles, state),
      )}
      htmlFor={id}
      id={id && `${id}__label`}
    >
      <div className={styles.field}>
        <div
          className={classNames(
            styles.label,
            (!isLabelVisible || inputGroupContext) && styles.isLabelHidden,
          )}
          id={id && `${id}__labelText`}
        >
          {label}
        </div>
        <input
          {...transferProps(restProps)}
          className={styles.input}
          disabled={isDisabled}
          id={id}
          ref={ref}
          required={required}
          type="checkbox"
        />
      </div>
      {(!inputGroupContext && helpText) && (
        <div
          className={styles.helpText}
          id={id && `${id}__helpText`}
        >
          {helpText}
        </div>
      )}
      {(!inputGroupContext && validationText) && (
        <div
          className={styles.validationText}
          id={id && `${id}__validationText`}
        >
          {validationText}
        </div>
      )}
    </label>
  );
});

export const CheckboxFieldWithGlobalProps = withGlobalProps<CheckboxFieldProps, HTMLInputElement>(CheckboxField, 'CheckboxField');

export default CheckboxFieldWithGlobalProps;
