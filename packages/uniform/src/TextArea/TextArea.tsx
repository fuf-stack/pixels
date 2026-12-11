import type { ReactNode } from 'react';
import type { InputValueTransform } from '../hooks/useInputValueTransform';
import type { ClassName } from './textAreaVariants';

import { useInputValueDebounce } from '../hooks/useInputValueDebounce';
import useUniformField from '../hooks/useUniformField/useUniformField';
import TextAreaControl from './subcomponents/TextAreaControl';

export { default as textAreaVariants } from './textAreaVariants';

export interface TextAreaProps {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** Child components. The content of the textarea. */
  children?: ReactNode;
  /** CSS class name */
  className?: ClassName;
  /** debounce delay in milliseconds for form state updates (default: 300ms) */
  debounceDelay?: number;
  /** Help text associated with the editable control. */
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
  /** Prevents changes, the text can still be focused, copied and is submitted */
  readOnly?: boolean;
  /** Displays content at the start of the text area */
  startContent?: ReactNode;
  /** Id to grab element in internal tests. */
  testId?: string;
  /** Converts between display and form values */
  transform?: InputValueTransform<string>;
}

/** Form input field for multiline text */
const TextArea = ({
  className = undefined,
  debounceDelay = 300,
  endContent = undefined,
  name,
  placeholder = ' ',
  startContent = undefined,
  ...uniformProps
}: TextAreaProps) => {
  const { field } = useUniformField({
    ...uniformProps,
    name,
    placeholder,
  });

  // debounce form updates, flush pending edits on blur
  const { value, onChange, onBlur } = useInputValueDebounce({
    debounceDelay,
    name,
    onBlur: field.onBlur,
    onChange: field.onChange,
    value: field.value,
  });

  return (
    <TextAreaControl
      className={className}
      endContent={endContent}
      field={{ ...field, onBlur, onChange, value }}
      placeholder={placeholder}
      startContent={startContent}
    />
  );
};

export default TextArea;
