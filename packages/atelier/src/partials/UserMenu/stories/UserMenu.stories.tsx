import type { Meta, StoryObj } from '@storybook/react-vite';

import { useState } from 'react';

import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import UserMenu from '../UserMenu';

const meta: Meta<typeof UserMenu> = {
  title: 'atelier/partials/UserMenu',
  component: UserMenu,
  args: {
    onSignOut: fn(),
    onThemeChange: fn(),
    user: { email: 'ada@atelier.example', id: 'ada', name: 'Ada Lovelace' },
  },
  parameters: { a11y: { test: 'error' } },
  render: (args, { canvasElement }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [theme, setTheme] = useState(args.theme);
    return (
      <div
        className={`${theme ?? ''} rounded-xl bg-background p-8 text-foreground`}
      >
        <UserMenu
          {...args}
          onThemeChange={(value) => {
            setTheme(value);
            args.onThemeChange?.(value);
          }}
          portalContainer={canvasElement}
          theme={theme}
        />
      </div>
    );
  },
};
export default meta;
type Story = StoryObj<typeof UserMenu>;
export const Default: Story = {
  tags: ['visual'],
  parameters: {
    visual: { target: '[data-component="menu"], [aria-haspopup="true"]' },
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'User menu',
    });
    await expect(trigger).toHaveTextContent('AL');
    await userEvent.click(trigger);
    const menu = await within(canvasElement.ownerDocument.body).findByRole(
      'menu',
      { name: 'User menu' },
    );
    await waitFor(
      () => {
        expect(menu).toBeVisible();
        let element: HTMLElement | null = menu;
        while (element) {
          expect(getComputedStyle(element).opacity).toBe('1');
          element = element.parentElement;
        }
      },
      { timeout: 5000 },
    );
  },
};
export const ThemeAndSignOut: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'User menu' });
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(body.getByText('ada@atelier.example')).toBeVisible();
    });
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Dark mode' }),
    );
    await expect(args.onThemeChange).toHaveBeenCalledWith('dark');
    await waitFor(() => {
      expect(trigger).toHaveFocus();
    });
    await userEvent.click(trigger);
    const lightMode = await body.findByRole('menuitem', { name: 'Light mode' });
    await waitFor(() => {
      expect(lightMode).toBeVisible();
    });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(trigger).toHaveFocus();
    });
    await userEvent.click(trigger);
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Sign out' }),
    );
    await expect(args.onSignOut).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(body.queryByRole('menu')).not.toBeInTheDocument();
    });
  },
};
