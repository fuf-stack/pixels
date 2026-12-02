import { describe, expect, test, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen } from '@testing-library/react';

import * as stories from './stories/UserMenu.stories';
import UserMenu from './UserMenu';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('UserMenu', () => {
  test('shows initials and offers the opposite theme', async () => {
    const onThemeChange = vi.fn();
    render(
      <UserMenu
        onThemeChange={onThemeChange}
        theme="light"
        user={{ id: 'ada', name: 'Ada Lovelace' }}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'User menu' });
    expect(trigger).toHaveTextContent('AL');
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Dark mode' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  test('switches back to light mode and signs out', async () => {
    const onSignOut = vi.fn();
    const onThemeChange = vi.fn();
    render(
      <UserMenu
        onSignOut={onSignOut}
        onThemeChange={onThemeChange}
        theme="dark"
        user={{ email: 'ada@atelier.example', id: 'ada' }}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'User menu' });
    expect(trigger).toHaveTextContent('A');
    fireEvent.click(trigger);
    expect(await screen.findByText('ada@atelier.example')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Light mode' }));
    expect(onThemeChange).toHaveBeenCalledWith('light');
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Sign out' }));
    expect(onSignOut).toHaveBeenCalledOnce();
  });

  test('hides actions without callbacks', async () => {
    render(<UserMenu user={{ id: 'ada', name: 'Ada' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'User menu' }));
    expect(await screen.findByText('Ada')).toBeInTheDocument();
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
  });
});
