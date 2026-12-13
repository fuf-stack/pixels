import type { TVClassName, TVProps } from '@fuf-stack/pixel-utils';
import type { ReactNode } from 'react';
import type { InputValueTransform } from '../hooks/useInputValueTransform';

import { Textarea as HeroTextArea } from '@heroui/input';

import { tv, variantsToClassNames } from '@fuf-stack/pixel-utils';

import { useInputValueDebounce } from '../hooks/useInputValueDebounce';
import { useUniformField } from '../hooks/useUniformField';

// input variants
export const textAreaVariants = tv({
  slots: {
    /** wrapper around the whole input */
    base: '',
    /** clear button */
    clearButton: '',
    /** help text below the field */
    description: 'px-1 pt-1',
    /** actual input element */
    input: '',
    /** inner wrapper (HeroUI inputWrapper slot) */
    inputWrapper: 'bg-content1 group-data-[focus=true]:border-focus',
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

type VariantProps = TVProps<typeof textAreaVariants>;
type ClassName = TVClassName<typeof textAreaVariants>;

export interface TextAreaProps extends VariantProps {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** Child components. The content of the textarea. */
  children?: ReactNode;
  /** CSS class name */
  className?: ClassName;
  /** debounce delay in milliseconds for form state updates (default: 300ms) */
  debounceDelay?: number;
  /** Shows help text below the field, kept above validation errors */
  description?: ReactNode;
  /** Determines if the TextArea is disabled or not. */
  disabled?: boolean;
  /** Displays content at the end of the text area */
  endContent?: ReactNode;
  /** Label displayed above the TextArea. */
  label?: ReactNode;
  /** Name the TextArea is registered at in HTML forms (react-hook-form). */
  name: string;
  /** placeholder for the textArea content. */
  placeholder?: string;
  /** Prevents changes while keeping the text area focusable and its value in validation and submission */
  readOnly?: boolean;
  /** Displays content at the start of the text area */
  startContent?: ReactNode;
  /** Id to grab element in internal tests. */
  testId?: string;
  /** Converts between display and form values */
  transform?: InputValueTransform<string>;
}

/**
 * TextArea component based on [HeroUI TextArea](https://www.heroui.com//docs/components/textarea)
 */
const TextArea = ({
  children = null,
  className: _className = undefined,
  debounceDelay = 300,
  endContent = undefined,
  name,
  placeholder = ' ',
  startContent = undefined,
  ...uniformFieldProps
}: TextAreaProps) => {
  const {
    ariaLabel,
    description,
    disabled,
    errorMessage,
    field: {
      onChange: fieldOnChange,
      onBlur: fieldOnBlur,
      value: fieldValue,
      ref,
    },
    invalid,
    label,
    readOnly,
    required,
    testId,
  } = useUniformField({ name, ...uniformFieldProps });

  // Use debounced handlers for form updates
  const { onChange, onBlur, value } = useInputValueDebounce({
    debounceDelay,
    name,
    onBlur: fieldOnBlur,
    onChange: fieldOnChange,
    value: fieldValue,
  });

  // classNames from slots
  const variants = textAreaVariants({ readOnly });
  const classNames = variantsToClassNames(variants, _className, 'base');

  return (
    <HeroTextArea
      ref={ref}
      // Only add aria-label if there's no meaningful placeholder (HeroUI uses placeholder as aria-label)
      aria-label={
        !placeholder || placeholder.trim() === '' ? ariaLabel : undefined
      }
      classNames={{
        base: classNames.base,
        clearButton: classNames.clearButton,
        description: classNames.description,
        // set padding to 0 for error message exit animation
        helperWrapper: 'p-0',
        input: classNames.input,
        inputWrapper: classNames.inputWrapper,
      }}
      data-testid={testId}
      description={description}
      endContent={endContent}
      errorMessage={errorMessage}
      id={testId}
      isDisabled={disabled}
      isInvalid={invalid}
      isReadOnly={readOnly}
      isRequired={required}
      label={label}
      labelPlacement="outside"
      name={name}
      onBlur={onBlur}
      onChange={onChange}
      placeholder={placeholder}
      startContent={startContent}
      value={value}
      variant="bordered"
    >
      {children}
    </HeroTextArea>
  );
};

export default TextArea;
