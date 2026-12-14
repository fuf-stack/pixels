import type { ReactNode } from 'react';
import type { FieldError, FieldValues, Path } from 'react-hook-form';
import type { InputValueTransform } from '../useInputValueTransform/useInputValueTransform';

import React from 'react';

import { useDebounce } from '@fuf-stack/pixels';

import { useSensitiveField } from '../../Form/subcomponents/SensitiveFields';
import { flattenFieldErrors, isValueEmpty } from '../../helpers';
import FieldCopyTestIdButton from '../../partials/FieldCopyTestIdButton';
import FieldValidationError from '../../partials/FieldValidationError';
import { useController } from '../useController/useController';
import { useFormContext } from '../useFormContext/useFormContext';
import { useInput } from '../useInput/useInput';
import { useInputValueDebounce } from '../useInputValueDebounce/useInputValueDebounce';
import { useInputValueTransform } from '../useInputValueTransform/useInputValueTransform';

export interface UseUniformFieldParams<
  TFieldValues extends FieldValues = FieldValues,
  TDisplay = unknown,
> {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** Delays form updates by this many milliseconds while edits show immediately, flushing on blur; 0 updates the form on every change (default: no debouncing) */
  debounceDelay?: number;
  /** Shows help text below the field, above validation errors while they are visible */
  description?: ReactNode;
  /** Disables the field and omits its value from validation data and submission */
  disabled?: boolean;
  /** Normalize nested RHF errors into a flat array for array-like fields */
  isArrayValue?: boolean;
  /** Optional label content */
  label?: ReactNode;
  /** Form field name */
  name: Path<TFieldValues> & string;
  /** Makes the field read-only: users can focus and copy it but not change it; its value is still validated and submitted */
  readOnly?: boolean;
  /** Redacts the field value from Uniform debug output */
  sensitive?: boolean;
  /** Optional explicit test id used to build stable test ids */
  testId?: string;
  /** Optional value transformation between form and display values */
  transform?: InputValueTransform<TDisplay>;
  /** Input type for special number handling */
  type?: 'text' | 'number' | 'password';
}

export interface UseUniformFieldReturn<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Computed aria-label fallback (field name) when no visible label exists. Components can override based on their accessibility needs (e.g., if placeholder provides sufficient context) */
  ariaLabel: string | undefined;
  /** react-hook-form control instance for advanced integrations */
  control: ReturnType<typeof useFormContext<TFieldValues>>['control'];
  /** Debug mode from Uniform provider */
  debugMode: ReturnType<typeof useFormContext<TFieldValues>>['debugMode'];
  /** Current value used to initialize uncontrolled components */
  defaultValue: unknown;
  /** Whether the field is currently disabled (from RHF) */
  disabled: boolean | undefined;
  /** Validation errors from form state; flattened only when `isArrayValue` is enabled */
  error: FieldError[] | undefined;
  /** Pre-built errorMessage node to plug into components */
  errorMessage: ReactNode | null;
  /** RHF controller field with transformed value/onChange (use this for simple components) */
  field: ReturnType<typeof useController<TFieldValues>>['field'];
  /** Helper to spread standardized error message props to underlying components */
  getErrorMessageProps: ReturnType<typeof useInput>['getErrorMessageProps'];
  /** Helper to spread standardized helper wrapper props (for spacing/animation) */
  getHelperWrapperProps: ReturnType<typeof useInput>['getHelperWrapperProps'];
  /** Helper to spread standardized label props to underlying components */
  getLabelProps: ReturnType<typeof useInput>['getLabelProps'];
  /** Access current form values (converted to validation-friendly format) */
  getValues: ReturnType<typeof useFormContext<TFieldValues>>['getValues'];
  /** Whether the field should show invalid state (debounced for smooth animations). True when field is invalid AND (dirty OR touched OR submitted) */
  invalid: boolean;
  /** Computed label node including optional test id copy button */
  label: ReactNode | null;
  /** onBlur handler from controller */
  onBlur: ReturnType<typeof useController<TFieldValues>>['field']['onBlur'];
  /** onChange handler from controller (with transform applied) */
  onChange: ReturnType<typeof useController<TFieldValues>>['field']['onChange'];
  /** Whether the field is read-only; its value stays registered, validated and submitted */
  readOnly: boolean;
  /** Ref to forward to underlying control */
  ref: ReturnType<typeof useController<TFieldValues>>['field']['ref'];
  /** Whether the field is required according to validation schema */
  required: boolean;
  /** Reset a specific field in the form */
  resetField: ReturnType<typeof useFormContext<TFieldValues>>['resetField'];
  /** Generated HTML data-testid for the field */
  testId: string;
}

/** Description support returned by `useUniformField` in addition to `UseUniformFieldReturn` */
export interface UseUniformFieldDescription {
  /** Help text shown below the field, above validation errors while they are visible */
  description: ReactNode | undefined;
  /** Helper to spread standardized description props (id and styles) to custom help text */
  getDescriptionProps: ReturnType<typeof useInput>['getDescriptionProps'];
}

/**
 * Combines frequently used form field logic into a single hook.
 *
 * Provides:
 * - Enhanced form context (validation-aware state, `testId`, value transforms)
 * - Controller field with nullish conversion handling
 * - Value transformation via `transform` prop:
 *   • Allows disentangled display and form values (e.g., string ↔ object, boolean ↔ array)
 *   • Automatically applies `toDisplayValue` to field value for components
 *   • Automatically applies `toFormValue` to display value when onChange is called
 *   • Works with `type` prop for automatic number/string conversion
 *   • Examples: storing objects while displaying strings, storing booleans as arrays, enriching values with metadata
 * - Optional debounced form updates via `debounceDelay`:
 *   • Edits show immediately, the form value updates after the delay or on blur
 *   • `transform` applies to the displayed value immediately, before the form update
 *   • `0` updates the form on every change
 * - Debounced `invalid` state with smart timing:
 *   • `true` (field becomes invalid): applies immediately so errors show right away
 *   • `false` (field becomes valid): delayed 200ms to allow smooth exit animations
 *   • Respects `prefers-reduced-motion` by skipping delays when user prefers reduced motion
 * - Smart `invalid` visibility (via `showInvalid`):
 *   • Shows errors when field is dirty OR touched OR form has been submitted
 *   • Prevents showing errors on pristine/untouched fields for better UX
 *   • Works well for all field types (text inputs, checkboxes, radios, arrays)
 * - Prebuilt `errorMessage` React node (with optional array-error normalization via `isArrayValue`)
 * - Read-only support: `readOnly` is returned for components to render a
 *   focusable, non-editable control; the field stays enabled in RHF, so its
 *   value is validated and submitted
 * - Computed `label` node which appends a `FieldCopyTestIdButton` in
 *   `debug-testids` mode
 * - `defaultValue` for uncontrolled defaults and all usual field handlers
 * - Access to form utilities: `control`, `getValues`, `resetField`
 * - Optional `description` help text, shown below the field and kept above
 *   validation errors in the prebuilt `errorMessage`
 * - Presentation helpers: `getLabelProps`, `getDescriptionProps`,
 *   `getErrorMessageProps`, `getHelperWrapperProps` for consistent wiring to underlying UI components
 */
export const useUniformField = <
  TFieldValues extends FieldValues = FieldValues,
  TDisplay = unknown,
>(
  params: UseUniformFieldParams<TFieldValues, TDisplay>,
): UseUniformFieldReturn<TFieldValues> & UseUniformFieldDescription => {
  const {
    name,
    ariaLabel: customAriaLabel,
    debounceDelay,
    description,
    disabled = false,
    isArrayValue = false,
    readOnly = false,
    sensitive = false,
    testId: explicitTestId,
    label,
    type,
    transform,
  } = params;

  // Use the declared type, so revealing a password never disables redaction.
  useSensitiveField(name, type === 'password' || sensitive);

  const {
    control,
    debugMode,
    formState: { submitCount },
    getFieldState,
    getValues,
    resetField,
  } = useFormContext<TFieldValues>();

  const {
    error: rawError,
    invalid: rawInvalid,
    isDirty,
    isTouched,
    required,
    testId,
  } = getFieldState(name, explicitTestId);

  const { field } = useController<TFieldValues>({
    control,
    disabled,
    name,
  });
  const {
    onChange: fieldOnChange,
    value: fieldValue,
    disabled: isDisabled,
    onBlur,
    ref,
  } = field;

  const { toDisplayValue, toFormValue } = useInputValueTransform<TDisplay>({
    transform,
    type,
  });

  // queue the stored value so a lossy display transform cannot change the commit
  const debounced = useInputValueDebounce({
    debounceDelay: debounceDelay ?? 0,
    name,
    onBlur,
    onChange: fieldOnChange,
    value: fieldValue,
  });
  const isDebounced = (debounceDelay ?? 0) > 0;
  const boundOnBlur = isDebounced ? debounced.onBlur : onBlur;
  // an explicit zero still validates on commit, other fields keep controller timing
  const updateValue =
    debounceDelay === undefined ? fieldOnChange : debounced.onChange;
  const boundValue = toDisplayValue(debounced.value);
  const boundOnChange = (eventOrValue: TDisplay | React.ChangeEvent) => {
    const displayValue =
      (eventOrValue as React.ChangeEvent<HTMLInputElement>)?.target?.value ??
      eventOrValue;
    updateValue(toFormValue(displayValue as TDisplay));
  };

  const defaultValue = (getValues() as Record<string, unknown>)?.[
    name as string
  ];

  /**
   * Determine when to show the invalid state to the user.
   *
   * Show errors when the field is invalid AND any of these conditions are met:
   *   - Field has a user-entered value (show validation errors like format/length while typing)
   *   - Field is touched (focused and blurred) - good for text inputs
   *   - Form has been submitted - shows all errors after submit attempt
   *
   * Note: `hasValue` is gated by `isDirty` so invalid initial values do not
   * show errors just because resolver-backed validation state is available.
   * Newly added empty array elements can be dirty, but stay hidden until blur
   * because they do not have a value yet.
   *
   * This prevents showing errors on pristine/untouched/empty fields for better UX.
   * Examples:
   *   - Text input: User loads form with empty required field → no error shown yet
   *   - Text input: User types invalid content → error shows immediately (has value)
   *   - Text input: User focuses and blurs without typing → error shows (via isTouched)
   *   - Checkbox/radio: User selects option → error shows immediately (has value)
   *   - Field array: User adds element → no error yet; after blur → error shows
   *   - Any field: User submits form → all errors show (via submitCount)
   *
   * The entire condition is debounced to prevent flickering and allow smooth animations.
   */

  // isValueEmpty handles marker strings, flat array wrappers, empty arrays, and empty objects
  const hasValue = !isValueEmpty(fieldValue);
  const showInvalid =
    rawInvalid && ((isDirty && hasValue) || isTouched || submitCount > 0);
  // Debounce to prevent flickering during rapid state changes
  const invalid = useDebounce(showInvalid, 200);

  // Build a label node that:
  // - shows the provided label (unless explicitly set to false)
  // - appends a copy-to-clipboard button for the test id in `debug-testids` mode
  // Consumers can pass this directly to component `label` props
  const showTestIdCopyButton = debugMode === 'debug-testids';
  const labelNode: ReactNode | null =
    !!label || showTestIdCopyButton ? (
      <>
        {label !== false ? label : null}
        {showTestIdCopyButton ? (
          <FieldCopyTestIdButton testId={testId} />
        ) : null}
      </>
    ) : null;

  // Array-like fields can receive nested RHF error objects (index keys, _errors).
  // Opt-in flattening keeps backward compatibility for components that rely on
  // object-shaped errors (e.g. FieldCard/FieldArray).
  const error = isArrayValue ? flattenFieldErrors(rawError) : rawError;
  const normalizedError = flattenFieldErrors(rawError);

  // Ready-to-render error message; consumers can drop this into their
  // component `errorMessage` prop without repeating mapping/markup
  // Keep the description visible while errors are shown: HeroUI components
  // replace their description with the error message, so render it above
  // the errors inside the error message node
  const errorMessage = (
    <>
      {description ? (
        <div className="px-1 pt-1 text-foreground-400">{description}</div>
      ) : null}
      <FieldValidationError error={normalizedError} testId={testId} />
    </>
  );

  // Generate standardized props for label, helper wrapper and error message
  // so consumers can spread them directly into UI components (e.g. HeroUI),
  // keeping animations/spacing consistent across fields
  const {
    getDescriptionProps,
    getErrorMessageProps,
    getLabelProps,
    getHelperWrapperProps,
  } = useInput({
    ref,
    classNames: {
      // set padding to 0 for error message exit animation
      helperWrapper: 'p-0',
    },
    description,
    errorMessage: JSON.stringify(error),
    isInvalid: invalid,
    isRequired: required,
    label,
    labelPlacement: 'outside',
  });

  // Compute aria-label: prefer custom prop, then use string label if available, otherwise field name
  // Components can further override this based on their specific accessibility needs
  // (e.g., Input/TextArea may skip this if they have a meaningful placeholder)
  const ariaLabel =
    customAriaLabel ?? (typeof label === 'string' ? label : name);

  return {
    ariaLabel,
    control,
    debugMode,
    defaultValue,
    description,
    disabled: isDisabled,
    error,
    errorMessage,
    field: {
      ...field,
      onBlur: boundOnBlur,
      onChange: boundOnChange as typeof field.onChange,
      value: boundValue as typeof field.value,
    },
    getDescriptionProps,
    getErrorMessageProps,
    getHelperWrapperProps,
    getLabelProps,
    getValues,
    invalid,
    label: labelNode,
    onBlur: boundOnBlur,
    onChange: boundOnChange as typeof field.onChange,
    readOnly,
    ref,
    required,
    resetField,
    testId,
  };
};
