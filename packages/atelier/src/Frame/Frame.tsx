import type { TVClassName } from '@fuf-stack/pixel-utils';
import type { ReactNode } from 'react';
import type {
  AtelierAuthState,
  AtelierDataState,
  AtelierFrameSlots,
  AtelierNavigation,
  AtelierRendererRegistry,
  AtelierResourceDefinition,
} from '../core';

import { useId, useMemo, useState } from 'react';

import { tv, variantsToClassNames } from '@fuf-stack/pixel-utils';
import Button from '@fuf-stack/pixels/Button';
import Drawer from '@fuf-stack/pixels/Drawer';

import { createAuthAdapter } from '../core/createAuthAdapter';
import { filterNavigationForState } from '../core/navigation';
import { getResourceRenderer } from '../core/renderers';
import { UserMenu } from '../partials/UserMenu';

/**
 * Slot-based class recipe for `Frame`.
 */
export const frameVariants = tv({
  slots: {
    appName: 'text-sm font-semibold tracking-tight text-foreground',
    base: 'flex min-h-[40rem] w-full overflow-hidden rounded-xl border border-default-200 bg-background text-foreground',
    content: 'flex min-h-0 flex-1 flex-col',
    header:
      'flex min-h-16 shrink-0 items-center gap-4 border-b border-default-200 bg-content1 px-4 md:px-6',
    navButton:
      'flex min-h-10 w-full items-center justify-start gap-2 rounded-lg px-3 text-left text-sm focus-visible:outline-2 focus-visible:outline-primary',
    resourceArea: 'min-w-0 flex-1 p-5 md:p-8',
    resourceTitle: 'mb-6 text-2xl font-semibold tracking-tight',
    shellMeta: 'flex min-w-0 items-center gap-3',
    sidebar:
      'hidden w-64 shrink-0 flex-col border-r border-default-200 bg-content1 p-4 md:flex',
    sidebarFooter:
      'mt-auto border-t border-default-200 pt-4 text-xs text-default-600',
    sidebarSection: 'mb-6',
    sidebarSectionLabel: 'mb-2 px-3 text-xs font-medium text-default-500',
    topBarActions: 'ml-auto flex items-center gap-3',
  },
  variants: {
    /** Marks the navigation item for the current path */
    active: {
      false: { navButton: 'text-default-600 hover:bg-default-100' },
      true: { navButton: 'bg-primary-50 font-medium text-primary-700' },
    },
    /** Narrows the desktop sidebar to an icon rail */
    collapsed: {
      true: { navButton: 'justify-center px-0', sidebar: 'w-20 px-3' },
    },
  },
});

type ClassName = TVClassName<typeof frameVariants>;

/**
 * Props for the core frame component.
 */
export interface FrameProps {
  /** Shows the app name in the header and mobile drawer */
  appName: string;
  /** Filters navigation and displays the current user */
  authState: AtelierAuthState;
  /** Overrides the frame slot classes */
  className?: ClassName;
  /** Shows a header toggle that collapses the desktop sidebar to an icon rail; defaults to true */
  collapsible?: boolean;
  /** Marks navigation items matching this pathname as active; defaults to / */
  currentPath?: string;
  /** Sets the resource state passed to renderers; defaults to ready */
  dataState?: AtelierDataState;
  /** Starts the desktop sidebar as an icon rail when collapsing is enabled; defaults to false */
  defaultCollapsed?: boolean;
  /** Populates the sidebar with grouped navigation items */
  navigation?: AtelierNavigation;
  /** Callback invoked with the target path when a navigation item is activated */
  onNavigate?: (to: string) => void;
  /** Callback invoked when the default user menu's sign-out action is selected */
  onSignOut?: () => void;
  /** Callback invoked with the theme selected in the default user menu */
  onThemeChange?: (theme: 'light' | 'dark') => void;
  /** Renders the mobile drawer and user menu inside this element instead of document.body, for example a themed app container */
  portalContainer?: Element;
  /** Resolves named resource renderers by rendererId */
  rendererRegistry?: AtelierRendererRegistry;
  /** Passes data to the active resource renderer */
  resourceData?: unknown;
  /** Passes an error to the active resource renderer */
  resourceError?: unknown;
  /** Selects the active resource; falls back to the first resource */
  resourceId?: string;
  /** Defines the available resource views */
  resources?: AtelierResourceDefinition[];
  /** Replaces content in the named frame slots */
  slots?: AtelierFrameSlots;
  /** Prefixes test ids; defaults to atelier-frame */
  testId?: string;
  /** Matches the default user menu to the application's theme */
  theme?: 'light' | 'dark';
  /** Replaces the header actions slot */
  topBarActions?: ReactNode;
  /** Replaces the user menu slot */
  userMenu?: ReactNode;
  /** Enables drawer-based navigation on small screens; defaults to true */
  withMobileDrawer?: boolean;
}

const defaultResourceId = 'default';

const getResourceById = (
  resources: AtelierResourceDefinition[],
  resourceId: string,
): AtelierResourceDefinition | undefined => {
  return resources.find((resource) => {
    return resource.id === resourceId;
  });
};

const defaultResource: AtelierResourceDefinition = {
  id: defaultResourceId,
  title: 'Workspace',
};

/**
 * Reusable frame component for app chrome, navigation, and pluggable
 * resource rendering.
 */
const Frame = ({
  appName,
  authState,
  className = undefined,
  collapsible = true,
  currentPath = '/',
  dataState = 'ready',
  defaultCollapsed = false,
  navigation = [],
  onNavigate = undefined,
  onSignOut = undefined,
  onThemeChange = undefined,
  portalContainer = undefined,
  rendererRegistry = {},
  resourceData = undefined,
  resourceError = undefined,
  resourceId = defaultResourceId,
  resources = [],
  slots = undefined,
  testId = 'atelier-frame',
  theme = undefined,
  topBarActions = undefined,
  userMenu = undefined,
  withMobileDrawer = true,
}: FrameProps) => {
  const sidebarId = useId();
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const desktopCollapsed = collapsible && isCollapsed;
  const variants = frameVariants({ collapsed: desktopCollapsed });
  const classNames = variantsToClassNames(variants, className, 'base');
  // consumer navigation classes, merged after the active and collapsed states
  const navButtonClassName =
    typeof className === 'object' && !Array.isArray(className)
      ? className.navButton
      : undefined;

  const auth = createAuthAdapter();
  const visibleNavigation = useMemo(() => {
    return filterNavigationForState(navigation, authState, auth);
  }, [navigation, authState, auth]);

  const resolvedResource = getResourceById(resources, resourceId) ??
    resources[0] ?? { ...defaultResource, id: resourceId };

  const renderResource = getResourceRenderer(
    resolvedResource,
    rendererRegistry,
  );
  const sharedSlots = slots ?? {};
  const resolvedUserMenu =
    userMenu ??
    sharedSlots.userMenu ??
    (authState.status === 'authenticated' && authState.user ? (
      <UserMenu
        onSignOut={onSignOut}
        onThemeChange={onThemeChange}
        portalContainer={portalContainer}
        theme={theme}
        user={authState.user}
      />
    ) : null);

  /**
   * Renders the same navigation structure for desktop and mobile contexts.
   */
  const renderSidebar = ({ mobile }: { mobile: boolean }) => {
    const compact = !mobile && desktopCollapsed;
    return (
      <aside
        aria-label={mobile ? 'Mobile sidebar' : 'Sidebar'}
        className={
          mobile ? 'flex min-h-full flex-col gap-2' : classNames.sidebar
        }
        data-testid={`${testId}__sidebar`}
        id={mobile ? undefined : sidebarId}
      >
        {!mobile ? (
          <div className="mb-8 flex min-h-8 items-center gap-3 px-1">
            {sharedSlots.sidebarHeader ?? (
              <>
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {appName.slice(0, 1)}
                </span>
                <span className={compact ? 'sr-only' : classNames.appName}>
                  {appName}
                </span>
              </>
            )}
          </div>
        ) : null}
        {visibleNavigation.map((section) => {
          return (
            <div
              key={section.id}
              className={classNames.sidebarSection}
              data-testid={`${testId}__section-${section.id}`}
            >
              {section.label ? (
                <div
                  className={
                    compact ? 'sr-only' : classNames.sidebarSectionLabel
                  }
                >
                  {section.label}
                </div>
              ) : null}
              <nav
                aria-label={section.label ?? section.id}
                className="grid gap-1"
              >
                {section.items.map((item) => {
                  return (
                    <button
                      key={item.id}
                      aria-current={
                        item.to === currentPath ? 'page' : undefined
                      }
                      aria-label={compact ? item.label : undefined}
                      className={variants.navButton({
                        active: item.to === currentPath,
                        className: navButtonClassName,
                        collapsed: compact,
                      })}
                      onClick={() => {
                        onNavigate?.(item.to);
                        setIsMobileNavOpen(false);
                      }}
                      title={compact ? item.label : undefined}
                      type="button"
                    >
                      <span aria-hidden="true" className="inline-flex">
                        {item.icon ?? (compact ? item.label.slice(0, 1) : null)}
                      </span>
                      <span className={compact ? 'sr-only' : undefined}>
                        {item.label}
                      </span>
                      {item.badge && !compact ? (
                        <span className="ml-auto">{item.badge}</span>
                      ) : null}
                    </button>
                  );
                })}
              </nav>
            </div>
          );
        })}
        {sharedSlots.sidebarFooter ? (
          <div className={classNames.sidebarFooter}>
            {sharedSlots.sidebarFooter}
          </div>
        ) : null}
      </aside>
    );
  };

  return (
    <section
      className={classNames.base}
      data-component="atelier-frame"
      data-testid={testId}
    >
      {renderSidebar({ mobile: false })}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className={classNames.header}>
          <div className={classNames.shellMeta}>
            {withMobileDrawer ? (
              <Button
                className="md:hidden"
                onClick={() => {
                  setIsMobileNavOpen(true);
                }}
                size="sm"
                variant="flat"
              >
                Menu
              </Button>
            ) : null}
            {collapsible ? (
              <button
                aria-controls={sidebarId}
                aria-expanded={!isCollapsed}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="hidden size-8 items-center justify-center rounded-md text-default-600 hover:bg-default-100 focus-visible:outline-2 focus-visible:outline-primary md:inline-flex"
                onClick={() => {
                  setIsCollapsed(!isCollapsed);
                }}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  width="18"
                >
                  <rect height="16" rx="2" width="18" x="3" y="4" />
                  <path d="M9 4v16" />
                </svg>
              </button>
            ) : null}
            <span className={`${classNames.appName} md:hidden`}>{appName}</span>
            <span className="hidden items-center gap-3 text-sm text-default-600 md:flex">
              <span aria-hidden="true">/</span>
              {sharedSlots.headerContent ?? resolvedResource.title}
            </span>
          </div>
          <div className={classNames.topBarActions}>
            {topBarActions ?? sharedSlots.headerActions}
            {resolvedUserMenu}
          </div>
        </header>
        <div className={classNames.content}>
          <main className={classNames.resourceArea}>
            <h1 className={classNames.resourceTitle}>
              {resolvedResource.title}
            </h1>
            {sharedSlots.pageChrome}
            {renderResource({
              data: resourceData,
              error: resourceError,
              resourceId: resolvedResource.id,
              state: dataState,
              title: resolvedResource.title,
            })}
          </main>
        </div>
      </div>
      {withMobileDrawer ? (
        <Drawer
          header={appName}
          isOpen={isMobileNavOpen}
          onClose={() => {
            setIsMobileNavOpen(false);
          }}
          placement="left"
          portalContainer={portalContainer}
        >
          {renderSidebar({ mobile: true })}
        </Drawer>
      ) : null}
    </section>
  );
};

export default Frame;
