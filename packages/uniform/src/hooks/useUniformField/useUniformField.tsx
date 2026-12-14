import type { ReactNode } from 'react';
import type { FieldValues } from 'react-hook-form';
import type { UniformFieldState, UseUniformFieldParams } from './types';

import React from 'react';

import { useDebounce } from '@fuf-stack/pixels';

import { useSensitiveField } from '../../Form/subcomponents/SensitiveFields';
import { flattenFieldErrors, isValueEmpty } from '../../helpers';
import FieldCopyTestIdButton from '../../partials/FieldCopyTestIdButton';
import FieldValidationError from '../../partials/FieldValidationError';
import { useController } from '../useController/useController';
import { useFormContext } from '../useFormContext/useFormContext';
import { useInputValueDebounce } from '../useInputValueDebounce/useInputValueDebounce';
import { useInputValueTransform } from '../useInputValueTransform/useInputValueTransform';

/**
 * Binds a form field's value, interactions, validation and label metadata
 *
 * Converts stored values for display and edited values back to form values
 * through `transform`, with automatic number conversion for numeric inputs
 *
 * With `debounceDelay`, edits show immediately while form updates wait for the
 * delay or blur; `transform` applies to the displayed value right away
 *
 * Reveals validation errors after editing a nonempty value, blur or submission,
 * keeping pristine fields quiet. Debounces invalid-state changes to avoid
 * flickering during validation updates
 *
 * Returns a bound `field` with callbacks, a focus ref, rendered validation
 * messages and label content, including the test ID action in debug mode
 * Stable IDs and accessible-name metadata support associations in controls
 * Form operations remain separate from the field bundle
 *
 * Only `disabled` reaches the form controller, so disabled values are omitted
 * from validation and submission. Read-only fields stay registered, controls
 * prevent changes while their value is still validated and submitted
 */
const useUniformField = <
  TFieldValues extends FieldValues = FieldValues,
  TDisplay = unknown,
>(
  params: UseUniformFieldParams<TFieldValues, TDisplay>,
): UniformFieldState<TFieldValues, TDisplay> => {
  // field configuration
  const {
    name,
    ariaLabel: customAriaLabel,
    debounceDelay,
    disabled = false,
    description,
    isArrayValue = false,
    testId: explicitTestId,
    label,
    placeholder,
    readOnly = false,
    sensitive = false,
    type,
    transform,
  } = params;

  // revealing a password never changes its diagnostic redaction
  useSensitiveField(name, type === 'password' || sensitive);

  // stable associations between the control, label and messages
  const associationId = React.useId();
  const ids = {
    control: `uniform-${associationId}`,
    label: `uniform-${associationId}-label`,
    description: `uniform-${associationId}-description`,
    error: `uniform-${associationId}-error`,
  };

  // form operations and submission state
  const {
    control,
    debugMode,
    formState: { submitCount },
    formReset,
    getFieldState,
    getValues,
    resetField,
  } = useFormContext<TFieldValues>();

  // validation and interaction state
  const {
    error: rawError,
    invalid: rawInvalid,
    isDirty,
    isTouched,
    required,
    testId,
  } = getFieldState(name, explicitTestId);

  // register the field and connect its value and callbacks
  const { field: controllerField } = useController<TFieldValues>({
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
  } = controllerField;

  const { toDisplayValue, toFormValue } = useInputValueTransform<TDisplay>({
    transform,
    type,
  });

  // queue the stored value so a lossy display transform cannot change the commit
  const debounced = useInputValueDebounce({
    debounceDelay: debounceDelay ?? 0,
    emptyValue: null,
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

  // show errors after editing a nonempty value, blur or submission
  const hasValue = !isValueEmpty(fieldValue);
  const showInvalid =
    rawInvalid && ((isDirty && hasValue) || isTouched || submitCount > 0);

  // allow validation messages to finish their exit animation
  const invalid = useDebounce(showInvalid, 200);

  // include the test ID action when debugging fields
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

  // preserve nested errors for groups, flatten messages for rendering
  const error = isArrayValue ? flattenFieldErrors(rawError) : rawError;
  const normalizedError = flattenFieldErrors(rawError);
  const errorMessage = (
    <FieldValidationError error={normalizedError} testId={testId} />
  );

  // prefer a visible label, use placeholder text only when the field has no label
  const fallbackLabel = !label && placeholder?.trim() ? placeholder : name;
  const ariaLabel =
    customAriaLabel ??
    (label && typeof label === 'string' ? label : fallbackLabel);

  // collect the bound field without exposing controller internals
  const field = {
    ariaLabel,
    customAriaLabel,
    defaultValue,
    description,
    disabled: isDisabled,
    error,
    errorMessage,
    hasErrors: normalizedError.length > 0,
    hasLabel: !!label,
    ids,
    invalid,
    label: labelNode,
    name: controllerField.name,
    onBlur: boundOnBlur,
    onChange: boundOnChange,
    readOnly,
    ref,
    required,
    testId,
    value: boundValue,
  };

  return {
    clearValue: debounced.clear,
    control,
    debugMode,
    field,
    formReset,
    getValues,
    resetField,
  };
};

export default useUniformField;
