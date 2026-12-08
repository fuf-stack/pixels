# atelier

Customizable base app package for fuf projects.

## Install

```bash
pnpm add @fuf-stack/atelier
```

## Quick Start

```tsx
import { Frame } from '@fuf-stack/atelier';

export function App() {
  return (
    <Frame
      appName="fuf atelier"
      authState={{ status: 'anonymous', user: null }}
      navigation={[
        {
          id: 'main',
          label: 'Main',
          items: [{ id: 'dashboard', label: 'Dashboard', to: '/' }],
        },
      ]}
      resources={[{ id: 'dashboard', title: 'Dashboard' }]}
    />
  );
}
```

## Core Exports

- `createAtelierApp(config)` normalizes app config defaults.
- `createAuthAdapter(adapter)` provides a role-aware default access check.
- `filterNavigationForState(...)` returns only visible/accessible navigation items.
- `getResourceRenderer(...)` resolves resource renderer with safe fallbacks.
- `createAtelierRouteContext(...)` provides a lightweight TanStack Start route-context helper.

## Application frame

`Frame` renders a full-height sidebar on desktop, a header with the
current resource title, and a drawer for navigation on small screens. The item
matching `currentPath` is marked as the current page.

The header toggle collapses the sidebar to an icon rail. Labels stay available
to screen readers and appear as hover titles. Give navigation items an `icon`
for the rail, otherwise it shows the first letter of the label. Set
`defaultCollapsed` to start collapsed, or `collapsible={false}` to always show
the full sidebar.

Slots replace parts of the frame:

- `sidebarHeader` replaces the app badge and name
- `sidebarFooter` adds content below the navigation
- `headerContent` replaces the resource title in the desktop header
- `headerActions` adds content before the user menu
- `pageChrome` adds content above the resource
- `userMenu` replaces the default user menu

Custom sidebar content should fit the rail when collapsing is enabled. For a
viewport-sized application, set the base class to
`min-h-screen rounded-none border-0`.

The frame does not restrict resources by authentication state. The app enforces
authorization and decides when to render its login or loading page.

## Login page

```tsx
import { Login, LoginForm } from '@fuf-stack/atelier';

export function LoginPage() {
  return (
    <Login appName="My workspace" variant="split">
      <LoginForm
        onSignIn={({ password, username }) => {
          // Forward the credentials to your auth integration
        }}
      />
    </Login>
  );
}
```

`Login` is the page frame: the app name, `title`, `description` and the
sign-in form passed as `children`. `variant` is `centered` by default.
`split` adds an introduction panel beside the form on wide screens, and
`aside` replaces its text. `providers` adds SSO buttons above the form,
separated by a divider labelled `dividerLabel`, and `footer` adds content
below it, such as a recovery link. Any form can go in `children`.

`LoginForm` is the ready-made username and password form. Set `loading`
while sign-in is pending and `errorMessage` when it fails. The username is an
email address by default. Set `usernameType="text"` to accept any username,
such as a login name. Text-mode usernames and passwords are passed exactly as
entered. The form validates the fields with Veto and sets the autofill hints
that browsers and password managers use. It passes the credentials to
`onSignIn` and stores nothing. Atelier has no authentication backend.
`initialValues` fills the fields when the form first renders, such as the
username of the last sign-in or a development account. Keep passwords out of
production builds.

All copy is set by plain props with English defaults, and Atelier does not build
sentences from them. When you rename the username field, also set the messages
and the page description that mention it:

```tsx
<Login appName="Acme" description="Sign in with your login name and password.">
  <LoginForm
    onSignIn={signIn}
    usernameLabel="Login name"
    usernameRequiredMessage="Enter your login name"
    usernameType="text"
  />
</Login>
```

The components are also exported from `@fuf-stack/atelier/Login` and
`@fuf-stack/atelier/LoginForm`.

## User menu and theme

For an authenticated user, the header shows an avatar with their initials. It
opens a Pixels `Menu` headed by the user's name and email. Pass `onThemeChange`
and `theme` to the frame to add an action that switches to the other theme, and
`onSignOut` to add a sign-out action. An action without its callback is hidden.

The app applies and stores the theme. Set the `light` or `dark` class on the app
container when `onThemeChange` fires. The menu panel renders in a portal. Pass
`theme` so the panel matches the app, otherwise it inherits the page theme.
If the theme class sits on an inner app container rather than the page root,
pass that element as `portalContainer` so the mobile drawer and the menu render
inside it. `userMenu` or `slots.userMenu` replaces the default menu.

The same menu is exported as `UserMenu`, also from
`@fuf-stack/atelier/partials/UserMenu`.

## Migrating from AtelierFrame

`AtelierFrame` is now `Frame`. Rename the import, the `AtelierFrameProps` type
to `FrameProps` and `atelierFrameVariants` to `frameVariants`. The subpath export
`@fuf-stack/atelier/AtelierFrame` is now `@fuf-stack/atelier/Frame`. The core
types such as `AtelierFrameSlots` and `AtelierNavigation` keep their names.

## Storybook examples

**atelier/Demo App** shows the frame and login together with sample data:
a dashboard, an analytics page, a project workspace and a login flow. The demo
login accepts any valid email address and a nonempty password. The layout
follows patterns from [shadcn's blocks](https://ui.shadcn.com/blocks), built
with Pixels components and the theme tokens.

The shared Tailwind configuration scans Atelier's sources. An app with its own
Tailwind setup needs to add Atelier's published JavaScript to its content
sources.

## Dependencies

Atelier depends on Uniform and Veto at runtime for the login form and its
validation. Megapixels is a development dependency for the example project
table and is not part of the published package's dependencies.
