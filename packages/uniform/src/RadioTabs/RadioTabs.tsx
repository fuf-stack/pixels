import type { TVClassName, TVProps } from '@fuf-stack/pixel-utils';
import type { TabsProps } from '@fuf-stack/pixels';
import type { TabProps } from '@fuf-stack/pixels/Tabs';
import type { ReactElement, ReactNode } from 'react';
import type { InputValueTransform } from '../hooks/useInputValueTransform';

import { useRef } from 'react';

import { RadioGroup as HeroRadioGroup } from '@heroui/radio';
import { VisuallyHidden } from '@react-aria/visually-hidden';

import { slugify, tv, variantsToClassNames } from '@fuf-stack/pixel-utils';
import Tabs from '@fuf-stack/pixels/Tabs';

import { createOptionValueConverter } from '../helpers';
import { useUniformField } from '../hooks/useUniformField';

export const radioTabsVariants = tv({
  slots: {
    base: [
      // Needs group for group-data condition.
      'group',
      // Match shared field wrapper layout.
      'flex w-full flex-col',
      // Keep spacing between label/tabs consistent.
      'gap-y-1.5',
    ],
    /** row around start content, tabs and end content (only rendered with start or end content) */
    contentWrapper: 'flex w-fit gap-2',
    cursor: '',
    /** help text below the field */
    description: 'px-1 pt-1',
    /** wrapper around end content (hidden when the content renders nothing, e.g. an inactive FieldReset action) */
    endContent: 'flex shrink-0 items-center empty:hidden',
    label:
      'mb-2 inline-flex cursor-default text-sm text-foreground subpixel-antialiased group-data-[invalid=true]:text-danger',
    tab: '',
    tabBase: '',
    tabContent: '',
    tabList: '',
    tabPanel: 'p-3',
    tabWrapper: '',
    /** wrapper around the tabs (only rendered with start or end content) */
    tabsWrapper: 'min-w-0',
    /** wrapper around start content (hidden when the content renders nothing) */
    startContent: 'flex shrink-0 items-center empty:hidden',
    wrapper: '',
  },
  variants: {
    hasContent: {
      true: {
        base: '',
        // keep start and end content next to the tab list, not the panel
        contentWrapper: 'w-full items-start',
        tabsWrapper: 'flex-1',
        tabBase: 'p-1',
        tabWrapper: [
          // border style
          'rounded-medium border border-divider',
          // full width
          'w-full',
        ],
      },
      false: {
        contentWrapper: 'items-center',
      },
    },
    // only used for compound variants with start or end content
    hasStartOrEndContent: {
      true: {},
    },
    fullWidth: {
      true: {
        contentWrapper: 'w-full',
        tabsWrapper: 'flex-1',
        tabWrapper: 'w-full',
      },
    },
    invalid: {
      true: {
        tabWrapper: 'rounded-medium border-2 !border-danger',
      },
    },
    readOnly: {
      true: {
        // Inner controls set their own cursors, so override every descendant.
        base: '**:cursor-not-allowed cursor-not-allowed opacity-disabled',
      },
    },
    // only used for compound variants, mirrors the Tabs variant
    variant: {
      bordered: {},
      light: {},
      solid: {},
      underlined: {},
    },
  },
  compoundVariants: [
    // Extend the tab list backdrop around start and end content, so they
    // visually belong to the tabs. Tabs with panels keep their own border.
    {
      hasContent: false,
      hasStartOrEndContent: true,
      variant: ['solid', 'bordered'],
      class: {
        contentWrapper: 'rounded-medium p-1',
        endContent: 'pe-2',
        startContent: 'ps-2',
        // The tab list clips overflow, so its own radius would cut the
        // corners of the selected tab once the padding moves to the wrapper.
        tabList: 'rounded-none bg-transparent p-0 dark:bg-transparent',
      },
    },
    {
      hasContent: false,
      hasStartOrEndContent: true,
      variant: 'solid',
      class: {
        contentWrapper: 'bg-default-100',
      },
    },
    {
      hasContent: false,
      hasStartOrEndContent: true,
      variant: 'bordered',
      class: {
        contentWrapper: 'shadow-xs border-medium border-default-200',
        tabList: 'border-0 shadow-none',
      },
    },
    // Show the invalid border around the extended backdrop
    {
      hasContent: false,
      hasStartOrEndContent: true,
      invalid: true,
      class: {
        contentWrapper: 'border-2 !border-danger',
        tabWrapper: 'border-0',
      },
    },
  ],
});

type VariantProps = TVProps<typeof radioTabsVariants>;
type ClassName = TVClassName<typeof radioTabsVariants>;

export interface RadioTabOption {
  /** Optional content inside of the tab */
  content?: ReactNode;
  /** disables the option */
  disabled?: boolean;
  /** option icon */
  icon?: ReactNode;
  /** option label */
  label?: ReactNode;
  /** HTML data-testid attribute of the option */
  testId?: string;
  /** option value */
  value: string | number | boolean;
}

export interface RadioTabsProps extends Omit<
  VariantProps,
  'hasContent' | 'hasStartOrEndContent' | 'invalid' | 'variant'
> {
  /** Custom aria-label for accessibility. If not provided, falls back to field name when no visible label exists */
  ariaLabel?: string;
  /** CSS class name */
  className?: ClassName;
  /** Shows help text below the field, kept above validation errors */
  description?: ReactNode;
  /** Determines if the Buttons are disabled or not. */
  disabled?: boolean;
  /** Displays content after the tabs, e.g. a FieldReset action */
  endContent?: ReactNode;
  /** Whether tabs should take up full container width */
  fullWidth?: boolean;
  /** determines orientation of the Buttons. */
  inline?: boolean;
  /** Label displayed next to the RadioButton. */
  label?: ReactNode;
  /** Name the RadioButtons are registered at in HTML forms (react-hook-form). */
  name: string;
  /** Radio button configuration. */
  options: RadioTabOption[];
  /** Prevents changes while keeping the tabs focusable and its value in validation and submission */
  readOnly?: boolean;
  /** Displays content before the tabs */
  startContent?: ReactNode;
  /** Id to grab element in internal tests. */
  testId?: string;
  /** Converts between option values (display) and form values */
  transform?: InputValueTransform;
  /** How the RadioTabs should look like. */
  variant?: TabsProps['variant'];
}

/**
 * RadioTabs component based on [HeroUI RadioGroup](https://www.heroui.com//docs/components/radio-group)
 * and [HeroUI Tabs](https://www.heroui.com//docs/components/tabs)
 */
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
  const {
    ariaLabel,
    description,
    disabled,
    errorMessage,
    field: { onBlur, onChange, ref, value },
    invalid,
    label,
    readOnly,
    required,
    testId,
  } = useUniformField({
    name,
    ...uniformFieldProps,
  });

  // Create a ref for the visual radio group to forward focus
  const visualRadioGroupRef = useRef<HTMLDivElement>(null);

  // Create converter to preserve number types for option values
  const { convertToOriginalType } = createOptionValueConverter(options);

  const tabOptions = options.map<TabProps>((option) => {
    return {
      content: option?.content,
      disabled: option?.disabled,
      // Tabs component uses string keys internally
      key: String(option.value),
      label: option?.label ?? option?.value,
      testId: slugify(`option_${option?.testId ?? option?.value}`, {
        replaceDots: true,
      }),
    };
  });

  const disabledAllKeys: string[] | undefined = tabOptions?.map((option) => {
    return option.key as string;
  });

  // check if any option has content
  // eslint-disable-next-line @typescript-eslint/no-misused-promises, @typescript-eslint/promise-function-async
  const hasContent = options.some((option) => {
    return option.content;
  });

  const hasStartOrEndContent = !!startContent || !!endContent;

  // classNames from slots
  const variants = radioTabsVariants({
    fullWidth,
    hasContent,
    hasStartOrEndContent,
    invalid,
    readOnly,
    // Tabs default to the solid variant
    variant: variant ?? 'solid',
  });
  const classNames = variantsToClassNames(variants, className, 'base');

  const tabs = (
    <Tabs
      className={{
        base: classNames.tabBase,
        cursor: classNames.cursor,
        panel: classNames.tabPanel,
        tab: classNames.tab,
        tabContent: classNames.tabContent,
        tabList: classNames.tabList,
        tabWrapper: classNames.tabWrapper,
      }}
      disabledKeys={disabled ? disabledAllKeys : undefined}
      // Tabs have no read-only mode: selection stays controlled and
      // changes are ignored, while tabs remain focusable.
      onSelectionChange={(key) => {
        if (key != null && !readOnly) {
          onChange(convertToOriginalType(key));
        }
      }}
      tabs={tabOptions}
      testId={testId}
      variant={variant}
      // make sure component is controlled (convert to string for Tabs)
      selectedKey={value != null ? String(value) : ''}
    />
  );

  return (
    <>
      {/* Visually hidden input for React Hook Form focus management */}
      <VisuallyHidden>
        <input
          ref={ref}
          aria-label={ariaLabel}
          name={name}
          onBlur={onBlur}
          onChange={(e) => {
            if (!readOnly) {
              onChange(convertToOriginalType(e.target.value));
            }
          }}
          onFocus={() => {
            // Forward focus to the first tab when RHF focuses this input
            const firstTab = visualRadioGroupRef.current?.querySelector(
              '[role="tab"]',
            ) as HTMLElement;
            firstTab?.focus();
          }}
          value={value ?? ''}
        />
      </VisuallyHidden>

      <HeroRadioGroup
        ref={visualRadioGroupRef}
        aria-label={ariaLabel}
        classNames={{
          base: classNames.base,
          description: classNames.description,
          label: classNames.label,
          wrapper: classNames.wrapper,
        }}
        // see HeroUI styles for group-data condition (data-invalid),
        // e.g.: https://github.com/heroui-inc/heroui/blob/main/packages/components/select/src/use-select.ts
        data-invalid={invalid}
        data-required={required}
        data-testid={testId}
        description={description}
        errorMessage={errorMessage}
        isDisabled={disabled}
        isInvalid={invalid}
        isReadOnly={readOnly}
        isRequired={required}
        label={label ? <legend>{label}</legend> : null}
        name={`${name}_radiotabs`}
        orientation={inline ? 'horizontal' : 'vertical'}
      >
        {hasStartOrEndContent ? (
          <div className={classNames.contentWrapper}>
            {startContent ? (
              <div className={classNames.startContent}>{startContent}</div>
            ) : null}
            <div className={classNames.tabsWrapper}>{tabs}</div>
            {endContent ? (
              <div className={classNames.endContent}>{endContent}</div>
            ) : null}
          </div>
        ) : (
          tabs
        )}
      </HeroRadioGroup>
    </>
  );
};

export default RadioTabs;
