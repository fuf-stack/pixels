import type { ReactNode, SyntheticEvent } from 'react';

import { useContext } from 'react';
import { components } from 'react-select';

import { SelectSlotContext } from './SelectContext';

/** Props inherited from the corresponding React Select adapter */
type SelectValueContainerProps = Parameters<
  typeof components.ValueContainer
>[0];

/** Start / end content props passed to react-select and read by SelectValueContainer */
export interface ReactSelectContentProps {
  endContent?: ReactNode;
  startContent?: ReactNode;
}

/** Matches elements inside start / end content that handle their own interaction. */
const INTERACTIVE_CONTENT_SELECTOR =
  'a, button, input, select, textarea, [role="button"], [tabindex]';

/**
 * Stops react-select control handlers (open menu on mouse down, open menu on
 * space, etc.) for interactive elements like buttons inside start / end
 * content. Clicks on plain content still focus the select and open the menu.
 */
const stopInteractiveContentEvent = (event: SyntheticEvent<HTMLElement>) => {
  const target = event.target as HTMLElement | null;
  const interactive = target?.closest(INTERACTIVE_CONTENT_SELECTOR);
  // only match inside the content wrapper, e.g. not a focusable modal ancestor
  if (interactive && event.currentTarget.contains(interactive)) {
    event.stopPropagation();
  }
};

/** Checks if start / end content should be rendered (renders 0, omits empty values) */
const hasContent = (content: ReactNode) => {
  return content !== undefined && content !== null && content !== false;
};

interface SelectContentProps {
  children: ReactNode;
  className?: string;
  slot: 'endContent' | 'startContent';
}

/** Wraps start / end content and shields interactive elements from react-select handlers. */
const SelectContent = ({
  children,
  className = undefined,
  slot,
}: SelectContentProps) => {
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={className}
      data-slot={slot}
      onKeyDown={stopInteractiveContentEvent}
      onMouseDown={stopInteractiveContentEvent}
      onTouchEnd={stopInteractiveContentEvent}
    >
      {children}
    </div>
  );
};

/** Renders optional start / end content around the react-select value container. */
const SelectValueContainer = (props: SelectValueContainerProps) => {
  const { selectProps } = props;
  const { endContent, startContent } = selectProps as typeof selectProps &
    ReactSelectContentProps;
  // useContext instead of use() keeps the React >=18 peer range working
  const classNames = useContext(SelectSlotContext);

  return (
    <>
      {hasContent(startContent) ? (
        <SelectContent className={classNames.startContent} slot="startContent">
          {startContent}
        </SelectContent>
      ) : null}
      <components.ValueContainer {...props} />
      {hasContent(endContent) ? (
        <SelectContent className={classNames.endContent} slot="endContent">
          {endContent}
        </SelectContent>
      ) : null}
    </>
  );
};

export default SelectValueContainer;
