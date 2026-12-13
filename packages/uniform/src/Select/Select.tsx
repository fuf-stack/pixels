import type { TVClassName, TVProps } from '@fuf-stack/pixel-utils';
import type { ReactNode } from 'react';
import type { MultiValue, Props, SingleValue } from 'react-select';
import type { InputValueTransform } from '../hooks/useInputValueTransform';
import type {
  ReactSelectContentProps,
  ReactSelectDescriptionProps,
} from './SelectComponents';

import { useState } from 'react';
import ReactSelect from 'react-select';

import { useSelect } from '@heroui/select';

import { cn, tv, variantsToClassNames } from '@fuf-stack/pixel-utils';

import { createOptionValueConverter, isValueEmpty } from '../helpers';
import { useFormContext } from '../hooks/useFormContext';
import { useUniformField } from '../hooks/useUniformField';
import {
  ControlComponent,
  DropdownIndicatorComponent,
  InputComponent,
  OptionComponent,
  ValueContainerComponent,
} from './SelectComponents';

export const selectVariants = tv({
  slots: {
    base: [
      // Enables group-data selectors used by child slots.
      'group',
      // Make field wrappers align with other form controls.
      'flex w-full flex-col',
      // Keep label/control vertical rhythm consistent.
      'gap-y-1.5',
      // Preserve existing text flow for select content.
      'leading-normal',
    ],
    clearIndicator:
      'rounded-md p-1 text-foreground-500 hover:cursor-pointer hover:bg-default-200 hover:text-foreground-800',
    control:
      'duration-150! min-h-10 rounded-lg border-2 border-default-200 bg-content1 transition-background hover:border-default-400 group-data-[invalid=true]:border-danger group-data-[invalid=true]:hover:border-danger motion-reduce:transition-none',
    control_focused: 'border-focus',
    crossIcon: '',
    /** help text below the field */
    description: 'px-1 pt-1 text-foreground-400 text-tiny',
    downChevron: '',
    dropdownIndicator:
      'rounded-md p-1 text-foreground-500 hover:cursor-pointer hover:bg-default-200 hover:text-black',
    endContent: 'flex shrink-0 items-center px-1',
    group: '',
    groupHeading: 'mb-1 ml-3 mt-2 text-sm text-foreground-500',
    indicatorsContainer: 'gap-1 p-1',
    indicatorSeparator: 'bg-default-300',
    input: 'py-0.5 pl-1',
    // see HeroUI styles for group-data condition,
    // e.g.: https://github.com/heroui-inc/heroui/blob/main/packages/core/theme/src/components/select.ts
    label:
      'pointer-events-auto inline-flex cursor-default text-sm text-foreground subpixel-antialiased group-data-[invalid=true]:!text-danger',
    loadingIndicator: '',
    loadingMessage: 'rounded-sm p-2 text-foreground-500',
    menu: 'mt-2 rounded-xl border border-default-200 bg-content1 p-1 shadow-lg',
    menuList: '',
    // ensure menu has same z-index as modal so it is visible when rendered in modal
    // see: https://github.com/heroui-inc/heroui/blob/main/packages/core/theme/src/components/modal.ts (see z-50)
    menuPortal: 'z-50!',
    multiValue: 'h-6 items-center gap-1.5 rounded bg-default-100 pl-2 pr-1',
    multiValueContainer: '',
    multiValueLabel: 'py-0 leading-5',
    multiValueRemove:
      'flex h-5 w-5 items-center justify-center rounded text-default-500 hover:cursor-pointer hover:border-default-300 hover:text-default-800',
    noOptionsMessage: 'rounded-sm p-2 text-foreground-500',
    option: 'rounded px-3 py-2 hover:cursor-pointer',
    option_disabled:
      'cursor-not-allowed! hover:cursor-not-allowed! opacity-disabled',
    option_focused: 'bg-default-100 active:bg-default-200',
    option_selected: 'bg-default-300',
    placeholder: 'ml-1 py-0.5 pl-1 text-sm text-foreground-500',
    selectContainer: '',
    singleValue: 'ml-1! leading-7!',
    startContent: 'flex shrink-0 items-center pl-2',
    valueContainer: 'gap-1 p-1',
  },
  variants: {
    disabled: {
      true: {
        base: '**:cursor-not-allowed cursor-not-allowed opacity-disabled',
        clearIndicator:
          'hover:cursor-not-allowed hover:bg-transparent hover:text-foreground-500',
        control: 'hover:border-default-200',
        dropdownIndicator:
          'hover:cursor-not-allowed hover:bg-transparent hover:text-foreground-500',
      },
    },
    readOnly: {
      true: {
        // Inner controls set their own cursors, so override every descendant.
        base: '**:cursor-not-allowed cursor-not-allowed opacity-disabled',
        clearIndicator:
          'hover:cursor-not-allowed hover:bg-transparent hover:text-foreground-500',
        control: 'hover:border-default-200',
        dropdownIndicator:
          'hover:cursor-not-allowed hover:bg-transparent hover:text-foreground-500',
      },
    },
  },
});

export interface SelectOption {
  /** set option to disabled state */
  disabled?: boolean;
  /**
   * True when option was auto-generated because the value wasn't found in options.
   * Use in renderOptionLabel to render a component that fetches the real label.
   */
  isFallback?: boolean;
  /** option label */
  label?: ReactNode;
  /** option value */
  value: string | number;
}

type VariantProps = TVProps<typeof selectVariants>;
type ClassName = TVClassName<typeof selectVariants>;

export interface SelectProps extends VariantProps {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** CSS class name */
  className?: ClassName; // string;
  /** Determine if the  */
  clearable?: boolean;
  /** Force menu open for debugging or visual testing. */
  debugMenuOpen?: boolean;
  /** Shows help text below the field, kept above validation errors */
  description?: ReactNode;
  /** Set the select to disabled state. */
  disabled?: boolean;
  /** Displays content at the end of the select control, before the clear and dropdown buttons */
  endContent?: ReactNode;
  /** Filter Select Options */
  filterOption?:
    undefined | ((option?: SelectOption, inputValue?: string) => boolean);
  /** The value of the search input */
  inputValue?: string;
  /** Label that should be associated with the select. */
  label?: ReactNode;
  /** Set the select to a loading state. */
  loading?: boolean;
  /** switch between single and multi select mode. */
  multiSelect?: boolean;
  /** The name for the Select component, used by react-hook-form */
  name: string;
  /** Handle change events on the input */
  onInputChange?: Props['onInputChange'];
  /** The options for the Select component */
  options: SelectOption[];
  /** Placeholder that is displayed when nothing is selected */
  placeholder?: string;
  /** Prevents changes while keeping the select focusable and its value in validation and submission */
  readOnly?: boolean;
  /** Render custom content when no options match the current search input. */
  renderEmptyOptions?: Props['noOptionsMessage'];
  /** Format the label of the option */
  renderOptionLabel?: undefined | Props['formatOptionLabel'];
  /**
   * Fallback option(s) for async selects when value isn't in current options.
   * Use when the selected value may not be in the options list (e.g., after
   * search results change). Used only if value not found in options.
   * For single select: pass the option object or undefined
   * For multi-select: pass an array of option objects
   */
  selectedOptionFallback?: SelectOption | SelectOption[];
  /** Displays content at the start of the select control, before the selected value */
  startContent?: ReactNode;
  /** HTML data-testid attribute used in e2e tests */
  testId?: string;
  /** Allows disentangled display and form values for a field. */
  transform?: InputValueTransform;
}

/** Hides react-select sub-components, e.g. multi-value remove buttons. */
const hiddenComponent = () => {
  return null;
};

/** Select component based on [HeroUI Select](https://www.heroui.com//docs/components/select) and [React-Select](https://react-select.com/home) */
const Select = ({
  className = undefined,
  clearable = true,
  debugMenuOpen = false,
  endContent = undefined,
  filterOption = undefined,
  inputValue = undefined,
  loading = false,
  multiSelect = false,
  name,
  onInputChange = undefined,
  options,
  placeholder = undefined,
  renderEmptyOptions = undefined,
  renderOptionLabel = undefined,
  selectedOptionFallback = undefined,
  startContent = undefined,
  ...uniformFieldProps
}: SelectProps) => {
  const {
    ariaLabel,
    description,
    disabled,
    errorMessage,
    field: { onBlur, onChange, ref, value },
    getDescriptionProps,
    getErrorMessageProps,
    getHelperWrapperProps,
    getLabelProps,
    invalid,
    label,
    readOnly,
    required,
    testId,
  } = useUniformField({
    // Multi-select values are arrays and can produce nested RHF error shapes.
    isArrayValue: multiSelect,
    name,
    ...uniformFieldProps,
  });

  // Get getFieldState to check isTouched in onChange callback
  const { getFieldState } = useFormContext();

  // Track if the select is focused
  const [isFocused, setIsFocused] = useState(false);

  // Create converter to preserve number types for option values
  const { convertToOriginalType } = createOptionValueConverter(options);

  // classNames from slots
  const variants = selectVariants({ disabled, readOnly });
  const classNames = variantsToClassNames(variants, className, 'base');

  // React-select classNames configuration
  const reactSelectClassNames = {
    clearIndicator: () => {
      return classNames.clearIndicator;
    },
    control: () => {
      return cn(classNames.control, {
        [classNames.control_focused]: isFocused && !invalid,
      });
    },
    dropdownIndicator: () => {
      return classNames.dropdownIndicator;
    },
    groupHeading: () => {
      return classNames.groupHeading;
    },
    indicatorSeparator: () => {
      return classNames.indicatorSeparator;
    },
    indicatorsContainer: () => {
      return classNames.indicatorsContainer;
    },
    input: () => {
      return classNames.input;
    },
    loadingIndicator: () => {
      return classNames.loadingIndicator;
    },
    loadingMessage: () => {
      return classNames.loadingMessage;
    },
    menu: () => {
      return classNames.menu;
    },
    menuList: () => {
      return classNames.menuList;
    },
    menuPortal: () => {
      return classNames.menuPortal;
    },
    multiValue: () => {
      return classNames.multiValue;
    },
    multiValueLabel: () => {
      return cn(`${getValueProps().className}`, classNames.multiValueLabel);
    },
    multiValueRemove: () => {
      return classNames.multiValueRemove;
    },
    noOptionsMessage: () => {
      return classNames.noOptionsMessage;
    },
    option: ({
      isDisabled: optionIsDisabled,
      isFocused: optionIsFocused,
      isSelected: optionIsSelected,
    }: {
      isDisabled: boolean;
      isFocused: boolean;
      isSelected: boolean;
    }) => {
      return cn(classNames.option, {
        [classNames.option_disabled]: optionIsDisabled,
        [classNames.option_focused]: optionIsFocused,
        [classNames.option_selected]: optionIsSelected,
      });
    },
    placeholder: () => {
      return classNames.placeholder;
    },
    singleValue: () => {
      return cn(classNames.singleValue, `${getValueProps().className}`);
    },
    valueContainer: () => {
      return classNames.valueContainer;
    },
  };

  const { getBaseProps, getTriggerProps, getValueProps } = useSelect({
    children: [],
    classNames,
    errorMessage,
    isDisabled: disabled,
    isInvalid: invalid,
    isLoading: loading,
    isRequired: required,
    label,
    labelPlacement: 'outside',
  });

  // react-select expects `isDisabled`, while our option contract uses `disabled`.
  const reactSelectOptions = options.map((option) => {
    return {
      ...option,
      isDisabled: option.disabled,
    };
  });

  // Compute selected option(s) for react-select
  //
  // Priority for finding options:
  // 1. Look in current options list
  // 2. Use selectedOptionFallback prop (for async selects with pre-fetched data)
  // 3. Create fallback with value as label
  //
  // Handles edge cases:
  // - Compares as strings to support both string and number values
  // - Returns null for empty single-select (required by react-select to clear)
  // - Creates fallback options when value exists but isn't in options list
  //   (common with async selects where options change after selection)
  const reactSelectValue = (() => {
    // Helper to find option by value
    const findOption = (v: string | number): SelectOption => {
      // First, look in options list
      const inOptions = options.find((option) => {
        return String(option.value) === String(v);
      });
      if (inOptions) {
        return inOptions;
      }

      // Second, look in selectedOptionFallback prop (for async selects)
      if (selectedOptionFallback) {
        if (Array.isArray(selectedOptionFallback)) {
          const inSelected = selectedOptionFallback.find((option) => {
            return String(option.value) === String(v);
          });
          if (inSelected) {
            return inSelected;
          }
        } else if (String(selectedOptionFallback.value) === String(v)) {
          return selectedOptionFallback;
        }
      }

      // Fallback: create option with value as label, marked as fallback
      return { isFallback: true, label: String(v), value: v };
    };

    if (multiSelect) {
      if (!Array.isArray(value) || isValueEmpty(value)) {
        return [];
      }
      return value.map((v) => {
        return findOption(v);
      });
    }

    // Single select - use isValueEmpty to handle marker strings (__NULL__, etc.)
    if (isValueEmpty(value)) {
      return null;
    }
    return findOption(value);
  })();

  // Handle selection change
  const handleChange = (
    option: MultiValue<SelectOption> | SingleValue<SelectOption>,
  ) => {
    if (readOnly) {
      return;
    }
    if (multiSelect) {
      onChange(
        (option as SelectOption[])?.map((_option) => {
          return convertToOriginalType(_option.value);
        }),
      );
    } else {
      const newValue = (option as SelectOption)?.value;
      // Pass null explicitly when clearing (not undefined)
      onChange(newValue != null ? convertToOriginalType(newValue) : null);
    }

    // Mark field as touched immediately when a selection is made if not already touched
    // This ensures validation errors show right away (isTouched becomes true)
    // For Select components, selecting an option is a complete user action
    // (unlike text inputs where typing is ongoing), so we mark as touched immediately
    const { isTouched: currentIsTouched } = getFieldState(name, testId);
    if (!currentIsTouched) {
      // Defer blur/touched notification until after the onChange value commit.
      // This prevents "one render cycle behind" validation states where blur
      // validation runs against the previous value.
      queueMicrotask(() => {
        onBlur();
      });
    }
  };

  // Read-only selects keep their value, so they never clear or open the menu.
  const isClearable = clearable && !readOnly;
  let menuIsOpen: boolean | undefined;
  if (readOnly) {
    menuIsOpen = false;
  } else if (debugMenuOpen) {
    menuIsOpen = true;
  }

  // Handle blur event
  const handleBlur = () => {
    setIsFocused(false);
    onBlur();
  };

  // Handle focus event
  const handleFocus = () => {
    setIsFocused(true);
  };

  // Link the input to the visible help text: the error message (which keeps
  // the description above the errors) while invalid, else the description
  const helpTextId = description ? getDescriptionProps().id : undefined;
  const descriptionId = invalid ? getErrorMessageProps().id : helpTextId;

  return (
    <div
      {...getBaseProps()}
      className={classNames.base}
      // see HeroUI styles for group-data condition (data-invalid),
      // e.g.: https://github.com/heroui-inc/heroui/blob/main/packages/components/select/src/use-select.ts
      data-required={required}
      data-testid={`${testId}_wrapper`}
    >
      {label ? (
        <label
          className={classNames.label}
          data-slot="label"
          htmlFor={`react-select-${name}-input`}
          id={getLabelProps().id}
        >
          {label}
          {required ? (
            <span aria-hidden className="ml-0.5 text-danger">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      <ReactSelect
        ref={ref}
        aria-errormessage=""
        aria-invalid={invalid}
        aria-label={ariaLabel}
        // set aria-labelledby to the label id so that the select is accessible
        aria-labelledby={
          label
            ? getTriggerProps()['aria-labelledby']?.split(' ')[1]
            : undefined
        }
        // forwarded to the input by InputComponent
        aria-readonly={readOnly || undefined}
        // react-select has no read-only mode: the control stays focusable,
        // while value removal, clearing, search, and the menu are blocked
        backspaceRemovesValue={!readOnly}
        classNames={reactSelectClassNames}
        components={{
          Control: ControlComponent,
          DropdownIndicator: DropdownIndicatorComponent,
          Input: InputComponent,
          ...(readOnly ? { MultiValueRemove: hiddenComponent } : {}),
          Option: OptionComponent,
          ValueContainer: ValueContainerComponent,
        }}
        // Does not affect the testId of the select, but is needed to pass it to sub-components
        data-testid={testId}
        filterOption={filterOption}
        formatOptionLabel={renderOptionLabel}
        // a pending search hides the selected value, read-only selects show it
        inputValue={readOnly ? '' : inputValue}
        instanceId={name}
        isClearable={isClearable}
        isDisabled={disabled}
        isLoading={loading}
        isMulti={multiSelect}
        isSearchable={!readOnly}
        menuIsOpen={menuIsOpen}
        // set menuPosition to fixed so that menu can be rendered
        // inside Card / Modal components, menuShouldBlockScroll
        // prevents container scroll when menu is open
        menuPosition="fixed"
        menuShouldBlockScroll
        name={name}
        noOptionsMessage={renderEmptyOptions}
        onBlur={handleBlur}
        onChange={handleChange}
        onFocus={handleFocus}
        onInputChange={onInputChange}
        options={reactSelectOptions}
        placeholder={placeholder}
        unstyled
        value={reactSelectValue}
        // custom props rendered by ValueContainerComponent (via selectProps)
        {...({
          endContent,
          endContentClassName: classNames.endContent,
          startContent,
          startContentClassName: classNames.startContent,
        } satisfies ReactSelectContentProps)}
        // help text id read by InputComponent (via selectProps)
        {...({ descriptionId } satisfies ReactSelectDescriptionProps)}
      />
      {invalid || description ? (
        <div {...getHelperWrapperProps()}>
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

export default Select;
