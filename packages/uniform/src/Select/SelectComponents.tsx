import type { ReactNode, SyntheticEvent } from 'react';

import { components } from 'react-select';

import { slugify } from '@fuf-stack/pixel-utils';

/** Start / end content props passed to react-select and read by ValueContainerComponent */
export interface ReactSelectContentProps {
  endContent?: ReactNode;
  endContentClassName?: string;
  startContent?: ReactNode;
  startContentClassName?: string;
}

/** Help text id passed to react-select and read by InputComponent */
export interface ReactSelectDescriptionProps {
  descriptionId?: string;
}

/** Mirrors the select test id, read-only state and help text onto the underlying react-select input element. */
export const InputComponent: typeof components.Input = (props) => {
  // @ts-expect-error data-testid is not a default prop
  // eslint-disable-next-line react/destructuring-assignment
  const testId = `${props.selectProps['data-testid']}`;
  // @ts-expect-error aria-readonly is not a default prop
  // eslint-disable-next-line react/destructuring-assignment
  const ariaReadOnly = props.selectProps['aria-readonly'] as true | undefined;
  const { 'aria-describedby': selectDescribedBy, selectProps } = props;
  const { descriptionId } = selectProps as typeof selectProps &
    ReactSelectDescriptionProps;
  // keep react-select's own descriptions (placeholder, live region) and add the help text
  const ariaDescribedBy =
    [selectDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined;
  return (
    <components.Input
      aria-readonly={ariaReadOnly}
      data-testid={testId}
      {...props}
      aria-describedby={ariaDescribedBy}
    />
  );
};

/** Wraps the control root to expose a stable `*_select` test id hook. */
export const ControlComponent: typeof components.Control = (props) => {
  // @ts-expect-error data-testid is not a default prop
  // eslint-disable-next-line react/destructuring-assignment
  const testId = `${props.selectProps['data-testid']}_select`;
  return (
    <div data-testid={testId}>
      <components.Control {...props} />
    </div>
  );
};

/** Adds deterministic option test ids and forwards disabled state semantics. */
export const OptionComponent: typeof components.Option = (props) => {
  const { isDisabled } = props;
  // @ts-expect-error data-testid is not a default prop
  // eslint-disable-next-line react/destructuring-assignment
  const testId = `${props.selectProps['data-testid']}_select_option_${slugify(String(props?.data?.testId ?? props?.data?.value), { replaceDots: true })}`;
  return (
    <div aria-disabled={isDisabled ? true : undefined} data-testid={testId}>
      <components.Option {...props} />
    </div>
  );
};

/** Wraps the dropdown indicator with a predictable test id for automation. */
export const DropdownIndicatorComponent: typeof components.DropdownIndicator = (
  props,
) => {
  // @ts-expect-error data-testid is not a default prop
  const testId = props?.selectProps['data-testid'] as string;
  return (
    <div data-testid={`${testId}_select_dropdown`}>
      <components.DropdownIndicator {...props} />
    </div>
  );
};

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
export const ValueContainerComponent: typeof components.ValueContainer = (
  props,
) => {
  const { selectProps } = props;
  const {
    endContent,
    endContentClassName,
    startContent,
    startContentClassName,
  } = selectProps as typeof selectProps & ReactSelectContentProps;

  return (
    <>
      {hasContent(startContent) ? (
        <SelectContent className={startContentClassName} slot="startContent">
          {startContent}
        </SelectContent>
      ) : null}
      <components.ValueContainer {...props} />
      {hasContent(endContent) ? (
        <SelectContent className={endContentClassName} slot="endContent">
          {endContent}
        </SelectContent>
      ) : null}
    </>
  );
};
