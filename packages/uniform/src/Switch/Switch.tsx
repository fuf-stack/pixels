import type { TVClassName, TVProps } from '@fuf-stack/pixel-utils';
import type { SwitchProps as HeroSwitchProps } from '@heroui/switch';
import type { ReactNode } from 'react';

import { useEffect, useRef } from 'react';

import { Switch as HeroSwitch } from '@heroui/switch';
import { VisuallyHidden } from '@react-aria/visually-hidden';

import { cn, tv, variantsToClassNames } from '@fuf-stack/pixel-utils';

import { useUniformField } from '../hooks/useUniformField';

export const switchVariants = tv({
  slots: {
    base: '',
    /** help text below the field */
    description: 'px-1 pt-1 text-foreground-400 text-tiny',
    endContent: '',
    errorMessage: 'ml-1 mt-1',
    // see HeroUI styles for group-data condition,
    // e.g.: https://github.com/heroui-inc/heroui/blob/main/packages/core/theme/src/components/select.ts
    label:
      'text-sm text-foreground subpixel-antialiased group-data-[invalid=true]:!text-danger group-data-[required=true]:after:ml-0.5 group-data-[required=true]:after:text-danger group-data-[required=true]:after:content-["*"]',
    outerWrapper: 'place-content-center',
    startContent: '',
    thumb: '',
    thumbIcon: '',
    wrapper: '',
  },
  variants: {
    readOnly: {
      true: {
        // Inner controls set their own cursors, so override every descendant.
        base: '**:cursor-not-allowed cursor-not-allowed opacity-disabled',
      },
    },
  },
});

type VariantProps = TVProps<typeof switchVariants>;
type ClassName = TVClassName<typeof switchVariants>;

export interface SwitchProps extends VariantProps {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** CSS class name */
  className?: ClassName;
  /** Shows help text below the field, kept above validation errors */
  description?: ReactNode;
  /** whether the select should be disabled */
  disabled?: boolean;
  /** Icon to be displayed at the end of the switch (when enabled) */
  endContent?: ReactNode;
  /** component displayed next to the switch */
  label?: ReactNode;
  /** name the field is registered under */
  name: string;
  /** Prevents changes while keeping the switch focusable and its value in validation and submission */
  readOnly?: boolean;
  /* Size of the switch */
  size?: 'sm' | 'md' | 'lg';
  /** Icon to be displayed at the start of the switch (when disabled) */
  startContent?: ReactNode;
  /** HTML data-testid attribute used in e2e tests */
  testId?: string;
  /** Icon to be displayed inside the thumb */
  thumbIcon?: HeroSwitchProps['thumbIcon'];
}

/**
 *  Switch component based on [HeroUI Switch](https://www.heroui.com//docs/components/switch)
 */
const Switch = ({
  className = undefined,
  endContent = undefined,
  name,
  size = undefined,
  startContent = undefined,
  thumbIcon = undefined,
  ...uniformFieldProps
}: SwitchProps) => {
  const {
    ariaLabel,
    defaultValue,
    description,
    disabled,
    errorMessage,
    field,
    getDescriptionProps,
    getErrorMessageProps,
    getHelperWrapperProps,
    invalid,
    label,
    onBlur,
    onChange,
    readOnly,
    ref,
    required,
    testId,
  } = useUniformField({
    name,
    ...uniformFieldProps,
  });

  // Link the visible control to its help text: the error message (which keeps
  // the description above the errors) while invalid, else the description
  const helpTextId = description ? getDescriptionProps().id : undefined;
  const descriptionId = invalid ? getErrorMessageProps().id : helpTextId;

  // Ref for the visual switch to forward focus
  const visualSwitchRef = useRef<HTMLInputElement>(null);

  // HeroUI Switch does not forward aria-describedby to its input and resets
  // the attribute when it re-renders, so link the help text after every render
  useEffect(() => {
    const input = visualSwitchRef.current;
    if (!input) {
      return;
    }
    if (descriptionId) {
      input.setAttribute('aria-describedby', descriptionId);
    } else {
      input.removeAttribute('aria-describedby');
    }
  });

  // classNames from slots
  const variants = switchVariants({ readOnly });
  const classNames = variantsToClassNames(variants, className, 'outerWrapper');

  return (
    <div className={classNames.outerWrapper}>
      {/* Visually hidden input for form accessibility and focus management */}
      <VisuallyHidden>
        <input
          ref={ref}
          aria-label={ariaLabel}
          checked={!!field.value}
          name={name}
          onBlur={onBlur}
          onChange={(e) => {
            if (!readOnly) {
              onChange(e.target.checked);
            }
          }}
          onFocus={() => {
            // When RHF focuses this hidden input (e.g., on validation error),
            // forward focus to the visual switch to show focus ring
            visualSwitchRef.current?.focus();
          }}
          type="checkbox"
        />
      </VisuallyHidden>
      {/* Visual HeroSwitch component */}
      <HeroSwitch
        ref={visualSwitchRef}
        aria-label={ariaLabel}
        classNames={classNames}
        data-invalid={invalid}
        data-required={required}
        data-testid={testId}
        defaultSelected={!!defaultValue}
        endContent={endContent}
        isDisabled={disabled}
        isReadOnly={readOnly}
        isSelected={!!field.value}
        name={`${name}_switch`}
        onValueChange={onChange}
        size={size}
        startContent={startContent}
        thumbIcon={thumbIcon}
      >
        {label}
      </HeroSwitch>
      {invalid || description ? (
        <div
          {...getHelperWrapperProps()}
          className={cn(
            getHelperWrapperProps()?.className,
            // force helper to be visible (for some reason it's hidden by default) and remove margin
            'ml-0 block',
          )}
        >
          {invalid ? (
            <div {...getErrorMessageProps()}>{errorMessage}</div>
          ) : (
            <div
              className={classNames.description}
              data-slot="description"
              id={getDescriptionProps().id}
            >
              {description}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default Switch;
