import type { MenuItem } from '@fuf-stack/pixels/Menu';
import type { AtelierUser } from '../../core';

import Avatar from '@fuf-stack/pixels/Avatar';
import Menu from '@fuf-stack/pixels/Menu';

export interface UserMenuProps {
  /** Callback invoked when the user selects sign out, hides the action when omitted */
  onSignOut?: () => void;
  /** Callback invoked with the opposite theme when the theme action is selected, hides the action when omitted */
  onThemeChange?: (theme: 'light' | 'dark') => void;
  /** Renders the menu inside this element instead of document.body, for example a themed app container */
  portalContainer?: Element;
  /** Applies this theme to the menu panel and labels the theme action with the other theme; the panel inherits the page theme when omitted */
  theme?: 'light' | 'dark';
  /** Shows the current user's initials on the trigger and name and email in the menu */
  user: AtelierUser;
}

/** Derives up to two initials from the user's name, then email */
const getInitials = ({ email, name }: AtelierUser): string => {
  const nameInitials = (name ?? '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => {
      return part.slice(0, 1);
    })
    .join('')
    .toUpperCase();
  if (nameInitials) {
    return nameInitials;
  }
  return email ? email.slice(0, 1).toUpperCase() : 'U';
};

/** Account menu with the user's identity, a theme switch and sign-out action */
const UserMenu = ({
  onSignOut = undefined,
  onThemeChange = undefined,
  portalContainer = undefined,
  theme = undefined,
  user,
}: UserMenuProps) => {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  const actions: MenuItem[] = [];
  if (onThemeChange) {
    actions.push({
      key: 'theme',
      label: nextTheme === 'dark' ? 'Dark mode' : 'Light mode',
      onClick: () => {
        onThemeChange(nextTheme);
      },
    });
  }
  if (onSignOut) {
    actions.push({
      key: 'sign-out',
      label: 'Sign out',
      onClick: onSignOut,
    });
  }

  return (
    <Menu
      className={{
        heading: 'mb-1 border-b border-default-200 px-2 pt-1 pb-2',
        // apply the theme to the portaled panel, it renders outside the app container
        panel: `${theme ?? ''} min-w-56 text-foreground`,
        section: 'mb-0',
      }}
      items={[
        {
          items: actions,
          key: 'account',
          label: (
            <span className="flex min-w-0 flex-col normal-case">
              <span className="truncate text-sm font-semibold text-foreground">
                {user.name ?? 'Your account'}
              </span>
              {user.email ? (
                <span className="truncate text-xs font-normal text-default-600">
                  {user.email}
                </span>
              ) : null}
            </span>
          ),
        },
      ]}
      placement="bottom-end"
      portalContainer={portalContainer}
      triggerButtonProps={{
        'aria-label': 'User menu',
        disableRipple: true,
        className:
          'size-10 min-w-10 shrink-0 rounded-full border border-default-200 bg-content1 p-0 text-foreground data-[hover=true]:opacity-100',
        variant: 'light',
      }}
    >
      <Avatar
        className={{
          base: 'size-10 bg-primary-100 text-primary-800',
          fallback: 'text-sm font-semibold',
        }}
        fallback={getInitials(user)}
        src=""
      />
    </Menu>
  );
};

export default UserMenu;
