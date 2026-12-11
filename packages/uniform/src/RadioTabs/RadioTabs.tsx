import type { TabsProps } from '@fuf-stack/pixels';
import type { ReactElement, ReactNode } from 'react';
import type { InputValueTransform } from '../hooks/useInputValueTransform';
import type { ClassName, VariantProps } from './radioTabsVariants';

import useUniformField from '../hooks/useUniformField/useUniformField';
import RadioTabsControl from './subcomponents/RadioTabsControl';

export { default as radioTabsVariants } from './radioTabsVariants';

export interface RadioTabOption {
  /** Optional content inside of the tab */
  content?: ReactNode;
  /** Disables the field */
  disabled?: boolean;
  /** option icon */
  icon?: ReactNode;
  /** Field label */
  label?: ReactNode;
  /** HTML data-testid attribute for e2e tests */
  testId?: string;
  /** option value */
  value: string | number | boolean;
}

export interface RadioTabsProps extends Omit<
  VariantProps,
  'appearance' | 'hasContent' | 'hasStartOrEndContent' | 'invalid'
> {
  /** Custom accessible name */
  ariaLabel?: string;
  /** CSS class name */
  className?: ClassName;
  /** Help text associated with the field */
  description?: ReactNode;
  /** Disables the field */
  disabled?: boolean;
  /** Displays content after the tabs, e.g. a FieldReset action */
  endContent?: ReactNode;
  /** Whether tabs should take up full container width */
  fullWidth?: boolean;
  /** Arranges options horizontally */
  inline?: boolean;
  /** Field label */
  label?: ReactNode;
  /** Field name */
  name: string;
  /** Available options */
  options: RadioTabOption[];
  /** Prevents changes while keeping the selection in validation and submission */
  readOnly?: boolean;
  /** Displays content before the tabs */
  startContent?: ReactNode;
  /** HTML data-testid attribute for e2e tests */
  testId?: string;
  /** Converts between option values (display) and form values */
  transform?: InputValueTransform;
  /** How the RadioTabs should look like. */
  variant?: TabsProps['variant'];
}

/** Form selection field displayed as tabs with optional panels */
const RadioTabs = ({
  className = undefined,
  endContent = undefined,
  fullWidth = false,
  inline = false,
  name,
  options,
  startContent = undefined,
  variant = undefined,
  ...uniformFieldProps
}: RadioTabsProps): ReactElement => {
  const { field } = useUniformField({ ...uniformFieldProps, name });

  return (
    <RadioTabsControl
      className={className}
      endContent={endContent}
      field={field}
      fullWidth={fullWidth}
      inline={inline}
      options={options}
      startContent={startContent}
      variant={variant}
    />
  );
};

export default RadioTabs;
