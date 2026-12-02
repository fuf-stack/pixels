import { describe, expect, test, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen } from '@testing-library/react';

import Frame from './Frame';
import * as stories from './stories/Frame.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('Frame', () => {
  test('renders app metadata and resource title', () => {
    render(
      <Frame
        appName="fuf atelier"
        authState={{ status: 'anonymous', user: null }}
        resources={[{ id: 'projects', title: 'Projects' }]}
      />,
    );

    expect(screen.getAllByText('fuf atelier').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { name: 'Projects' }),
    ).toBeInTheDocument();
  });

  test('shows authenticated navigation items', () => {
    render(
      <Frame
        appName="fuf atelier"
        authState={{
          status: 'authenticated',
          user: { id: 'u-1', roles: ['admin'] },
        }}
        navigation={[
          {
            id: 'workspace',
            items: [
              { id: 'dashboard', label: 'Dashboard', to: '/' },
              {
                id: 'admin',
                label: 'Admin',
                roles: ['admin'],
                to: '/admin',
              },
            ],
            label: 'Workspace',
          },
        ]}
      />,
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  test('hides role protected item for non-admin user', () => {
    render(
      <Frame
        appName="fuf atelier"
        authState={{
          status: 'authenticated',
          user: { id: 'u-2', roles: ['member'] },
        }}
        navigation={[
          {
            id: 'workspace',
            items: [
              { id: 'dashboard', label: 'Dashboard', to: '/' },
              {
                id: 'admin',
                label: 'Admin',
                roles: ['admin'],
                to: '/admin',
              },
            ],
            label: 'Workspace',
          },
        ]}
      />,
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.queryByText('Admin')).not.toBeInTheDocument();
  });

  test('calls onNavigate when navigation item is clicked', () => {
    const onNavigate = vi.fn();

    render(
      <Frame
        appName="fuf atelier"
        authState={{ status: 'anonymous', user: null }}
        navigation={[
          {
            id: 'workspace',
            items: [{ id: 'dashboard', label: 'Dashboard', to: '/dashboard' }],
            label: 'Workspace',
          },
        ]}
        onNavigate={onNavigate}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }));
    expect(onNavigate).toHaveBeenCalledWith('/dashboard');
  });

  test('hides mobile menu trigger when drawer is disabled', () => {
    render(
      <Frame
        appName="fuf atelier"
        authState={{ status: 'anonymous', user: null }}
        withMobileDrawer={false}
      />,
    );

    expect(
      screen.queryByRole('button', { name: 'Menu' }),
    ).not.toBeInTheDocument();
  });
});

describe('Sidebar rail', () => {
  test('keeps consumer classes over the collapsed and active styles', () => {
    render(
      <Frame
        appName="Atelier"
        authState={{ status: 'anonymous' }}
        className={{ navButton: 'bg-danger-50 px-6', sidebar: 'w-32' }}
        currentPath="/help"
        defaultCollapsed
        navigation={[
          { id: 'main', items: [{ id: 'help', label: 'Help', to: '/help' }] },
        ]}
      />,
    );
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' });
    expect(sidebar).toHaveClass('w-32');
    expect(sidebar).not.toHaveClass('w-20');
    const item = screen.getByRole('button', { name: 'Help' });
    expect(item).toHaveClass('bg-danger-50', 'px-6');
    expect(item).not.toHaveClass('bg-primary-50');
    expect(item).not.toHaveClass('px-0');
  });

  test('retains named navigation and active state when collapsed', () => {
    const onNavigate = vi.fn();
    render(
      <Frame
        appName="Atelier"
        authState={{
          status: 'authenticated',
          user: { id: 'ada', name: 'Ada' },
        }}
        currentPath="/projects"
        navigation={[
          {
            id: 'main',
            items: [{ id: 'projects', label: 'Projects', to: '/projects' }],
          },
        ]}
        onNavigate={onNavigate}
      />,
    );
    const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(toggle);
    expect(
      screen.getByRole('button', { name: 'Expand sidebar' }),
    ).toHaveAttribute('aria-expanded', 'false');
    const item = screen.getByRole('button', { name: 'Projects' });
    expect(item).toHaveAttribute('aria-current', 'page');
    fireEvent.click(item);
    expect(onNavigate).toHaveBeenCalledWith('/projects');
  });

  test('does not collapse when the toggle is disabled', () => {
    render(
      <Frame
        appName="Atelier"
        authState={{ status: 'anonymous' }}
        collapsible={false}
        defaultCollapsed
      />,
    );
    expect(
      screen.queryByRole('button', { name: 'Expand sidebar' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('complementary', { name: 'Sidebar' }),
    ).not.toHaveClass('w-20');
  });
});
