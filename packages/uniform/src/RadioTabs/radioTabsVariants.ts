import type { TVClassName, TVProps } from '@fuf-stack/pixel-utils';

import { tv } from '@fuf-stack/pixel-utils';

import { fieldHelperVariants } from '../partials/FieldHelper/fieldHelperVariants';
import { fieldLabelVariants } from '../partials/FieldLabel/fieldLabelVariants';

export const radioTabsVariants = tv({
  extend: fieldHelperVariants,
  slots: {
    /** Container grouping the label, tabs and hints */
    base: [
      // Needs group for group-data condition.
      'group',
      // Match shared field wrapper layout.
      'flex w-full flex-col',
      'relative',
    ],
    /** Content after the tab list, hidden when it renders nothing (e.g. an inactive FieldReset action) */
    endContent: 'flex shrink-0 items-center empty:hidden',
    /** Highlight behind the selected tab */
    cursor: [
      '',
      // selection indicator surface
      'pointer-events-none absolute z-0 rounded-small bg-background shadow-small',
      // animate indicator position and size
      'transition-[left,top,width,height] duration-250 ease-out motion-reduce:transition-none',
      // dark theme surface
      'dark:bg-default',
    ],
    /** Label above the selection */
    label: [fieldLabelVariants.base, 'inline-flex', 'relative'],
    /** Content before the tab list, hidden when it renders nothing */
    startContent: 'flex shrink-0 items-center empty:hidden',
    /** Selectable tab button */
    tab: [
      '',
      // tab dimensions and appearance
      'group relative z-0 flex h-8 w-full cursor-pointer items-center justify-center rounded-small px-3 py-1 text-small outline-transparent transition-opacity outline-solid',
      // focus stacking and disabled state
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-30 data-[focus-visible=true]:z-10',
      // keyboard focus outline
      'data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-offset-2 data-[focus-visible=true]:outline-focus',
      // reduced motion
      'motion-reduce:transition-none',
    ],
    /** Container around the tab list and its start and end content */
    tabBase: ['', 'inline-flex w-full'],
    /** Text and icons inside a tab */
    tabContent: [
      '',
      // tab text and color transition
      'relative z-10 whitespace-nowrap text-foreground transition-colors',
      // selected text
      'group-data-[selected=true]:text-default-foreground',
      // reduced motion
      'motion-reduce:transition-none',
    ],
    /** Row of selectable tabs */
    tabList: [
      '',
      // tab row layout and surface
      'relative flex h-fit w-full flex-nowrap items-center gap-2 overflow-x-auto rounded-medium bg-default-100 p-1',
      // hide the horizontal scrollbar
      '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    ],
    /** Content associated with the selected tab */
    tabPanel: [
      'p-3',
      'p-3 outline-transparent outline-solid data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-offset-2 data-[focus-visible=true]:outline-focus',
    ],
    /** Container grouping the tab list and active panel */
    tabWrapper: '',
    /** Container around the tab engine */
    wrapper: '',
  },
  variants: {
    hasContent: {
      true: {
        base: '',
        tabBase: 'p-1',
        tabWrapper: [
          // border style
          'rounded-medium border border-divider',
          // full width
          'w-full',
        ],
      },
    },
    fullWidth: {
      true: {
        tabWrapper: 'w-full',
      },
    },
    hasStartOrEndContent: {
      true: { tabBase: 'items-center gap-2' },
    },
    invalid: {
      true: {
        tabWrapper: 'rounded-medium border-2 !border-danger',
      },
    },
    readOnly: {
      true: {
        // inner controls set their own cursors, override every descendant
        base: 'cursor-not-allowed opacity-disabled **:cursor-not-allowed',
      },
    },
    appearance: {
      bordered: {
        tabList:
          'border-2 border-default-200 bg-transparent shadow-xs dark:bg-transparent',
      },
      light: { tabList: 'bg-transparent dark:bg-transparent' },
      solid: {},
      underlined: {
        cursor:
          'rounded-none bg-foreground shadow-[0_1px_0px_0_rgba(0,0,0,0.05)] dark:bg-foreground',
        tab: 'rounded-none',
        tabList: 'rounded-none bg-transparent dark:bg-transparent',
      },
    },
  },
  compoundVariants: [
    // Extend the tab list surface around start and end content, so they
    // visually belong to the tabs. Tabs with panels keep their own border.
    {
      appearance: ['solid', 'bordered'],
      hasContent: false,
      hasStartOrEndContent: true,
      class: {
        endContent: 'pe-2',
        startContent: 'ps-2',
        tabBase: 'rounded-medium p-1',
        // the tab list clips overflow, its own radius would cut the corners
        // of the selected tab once the padding moves to the container
        tabList: 'rounded-none bg-transparent p-0 dark:bg-transparent',
      },
    },
    {
      appearance: 'solid',
      hasContent: false,
      hasStartOrEndContent: true,
      class: { tabBase: 'bg-default-100' },
    },
    {
      appearance: 'bordered',
      hasContent: false,
      hasStartOrEndContent: true,
      class: {
        tabBase: 'border-2 border-default-200 shadow-xs',
        tabList: 'border-0 shadow-none',
      },
    },
  ],
});

export type VariantProps = TVProps<typeof radioTabsVariants>;

export type ClassName = TVClassName<typeof radioTabsVariants>;

export type RadioTabsClassNames = Record<
  keyof ReturnType<typeof radioTabsVariants>,
  string
>;

export default radioTabsVariants;
