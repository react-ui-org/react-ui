import type { HTMLAttributes } from 'react';
import type {
  FeedbackColor,
  NeutralColor,
  Priority,
  State,
} from '../../types';

export type BadgePriority = Exclude<Priority, 'flat'>;

export type BadgeProps = Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
  /**
   * Color to clarify importance and meaning of the badge. Implements
   * [Feedback and Neutral color collections](/docs/foundation/collections#colors).
   * Not applied when `state` is set.
   */
  color?: FeedbackColor | NeutralColor;
  /**
   * Text to be displayed.
   */
  label: string;
  /**
   * Visual priority to highlight or suppress the badge.
   */
  priority?: BadgePriority;
  /**
   * Alter the badge to reflect the condition of its data: a validation result or a change
   * against the saved value. Takes precedence over `color`.
   */
  state?: State;
};
