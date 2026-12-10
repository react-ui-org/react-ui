import type {
  HTMLAttributes,
  ReactNode,
} from 'react';
import type {
  FeedbackColor,
  State,
} from '../../types';

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
  /**
   * Slot for individual card elements that build up the inner layout:
   * * `CardBody`
   * * `CardFooter`
   * * `ScrollView`
   */
  children: ReactNode;
  /**
   * Color to clarify importance and meaning of the card. Implements
   * [Feedback color collection](/docs/foundation/collections#colors).
   * Not applied when `state` is set.
   */
  color?: FeedbackColor;
  /**
   * Make the card more compact.
   */
  dense?: boolean;
  /**
   * If `true`, the card will be disabled.
   */
  disabled?: boolean;
  /**
   * Add shadow to pull the card above surface.
   */
  raised?: boolean;
  /**
   * Alter the card to reflect the condition of its data: a validation result or a change
   * against the saved value. Takes precedence over `color`.
   */
  state?: State;
};

export type CardBodyProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of the card.
   */
  children: ReactNode;
};

export type CardFooterProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Card actions, usually buttons.
   */
  children?: ReactNode;
};
