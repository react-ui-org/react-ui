import React from 'react';
import { withGlobalProps } from '../../providers/globalProps';
import { classNames } from '../../helpers/classNames/classNames';
import { transferProps } from '../../helpers/transferProps';
import { getRootColorClassName } from '../_helpers/getRootColorClassName';
import { getRootPriorityClassName } from '../_helpers/getRootPriorityClassName';
import { getRootStateClassName } from '../_helpers/getRootStateClassName';
import styles from './Badge.module.scss';
import type { BadgeProps } from './Badge.types';

export const Badge: React.FunctionComponent<BadgeProps> = ({
  color = 'info',
  label,
  priority = 'filled',
  state,
  ...restProps
}: BadgeProps) => (
  <div
    {...transferProps(restProps)}
    className={classNames(
      styles.root,
      getRootPriorityClassName(styles, priority),
      state
        ? getRootStateClassName(styles, state)
        : getRootColorClassName(styles, color),
    )}
  >
    {label}
  </div>
);

export const BadgeWithGlobalProps = withGlobalProps<BadgeProps, never>(Badge, 'Badge');

export default BadgeWithGlobalProps;
