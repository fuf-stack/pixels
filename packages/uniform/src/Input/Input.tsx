import type { InputHTMLAttributes, ReactNode } from 'react';
import type { InputValueTransform } from '../hooks/useInputValueTransform';
import type { ClassName } from './inputVariants';

import { useInputValueDebounce } from '../hooks/useInputValueDebounce';
import useUniformField from '../hooks/useUniformField/useUniformField';
import InputControl from './subcomponents/InputControl';

export { default as inputVariants } from './inputVariants';

export interface InputProps {
  /** Custom accessible name */
  ariaLabel?: string;
  /** Sets the browser autofill hint, for example username or current-password (default: off) */
  autoComplete?: InputHTMLAttributes<HTMLInputElement>['autoComplete'];
  /** CSS class name */
  className?: ClassName;
  /** Shows a clear button when the input has a value */
  clearable?: boolean;
  /** Delay in milliseconds before updating form state (default: 300) */
  debounceDelay?: number;
  /** Help text associated with the input */
  description?: ReactNode;
  /** Disables the input */
  disabled?: boolean;
  /** Content at the end of the input */
  endContent?: ReactNode;
  /** Hides the password visibility toggle (default: false) */
  hidePasswordToggle?: boolean;
  /** Field label */
  label?: ReactNode;
  /** Field name */
  name: string;
  /** Callback when the input value is cleared */
  onClear?: () => void;
  /** Placeholder text */
  placeholder?: string;
  /** Prevents changes, the value can still be focused, copied and is submitted */
  readOnly?: boolean;
  /** Redacts diagnostic values, password fields are always redacted */
  sensitive?: boolean;
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Content at the start of the input */
  startContent?: ReactNode;
  /** HTML data-testid attribute for e2e tests */
  testId?: string;
  /** Conversion between display and form values */
  transform?: InputValueTransform<string>;
  /** Switches the field to email, number or password entry; defaults to plain text */
  type?: 'email' | 'number' | 'password';
}

/** Form input field for text, email, passwords or numbers */
const Input = ({
  autoComplete = 'off',
  className = undefined,
  clearable = false,
  debounceDelay = 300,
  endContent = undefined,
  hidePasswordToggle = false,
  name,
  onClear = undefined,
  placeholder = ' ',
  size = 'md',
  startContent = undefined,
  type = undefined,
  ...uniformProps
}: InputProps) => {
  const { field, formReset } = useUniformField({
    ...uniformProps,
    name,
    placeholder,
    type,
  });

  // debounce form updates, flush pending edits on blur
  const { value, onChange, onBlur, clear } = useInputValueDebounce({
    debounceDelay,
    emptyValue: '',
    name,
    onBlur: field.onBlur,
    onChange: field.onChange,
    value: field.value,
  });

  return (
    <InputControl
      key={`${name}-${type}-${hidePasswordToggle}`}
      autoComplete={autoComplete}
      className={className}
      clearable={clearable}
      endContent={endContent}
      field={{ ...field, onBlur, onChange, value }}
      hidePasswordToggle={hidePasswordToggle}
      onClear={onClear}
      onReset={clear}
      placeholder={placeholder}
      size={size}
      startContent={startContent}
      subscribeReset={formReset.subscribe}
      type={type}
    />
  );
};

export default Input;
