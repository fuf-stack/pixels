import { describe, expect, test } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { render, screen } from '@testing-library/react';

import Login from './Login';
import * as stories from './stories/Login.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('Login', () => {
  test('frames any form passed as children', () => {
    render(
      <Login appName="Atelier" description="Use your access code.">
        <form aria-label="Access code">
          <input aria-label="Code" />
        </form>
      </Login>,
    );

    expect(screen.getByText('Atelier')).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Welcome back' }),
    ).toBeVisible();
    expect(screen.getByText('Use your access code.')).toBeVisible();
    expect(screen.getByRole('form', { name: 'Access code' })).toContainElement(
      screen.getByLabelText('Code'),
    );
  });

  test('shows the default description and no divider without providers', () => {
    render(<Login appName="Atelier" />);

    expect(screen.getByText('Sign in to your account.')).toBeVisible();
    expect(screen.queryByText('Or')).not.toBeInTheDocument();
  });

  test('separates providers from the form with the divider label', () => {
    const { rerender } = render(
      <Login
        appName="Atelier"
        providers={<button type="button">Use SSO</button>}
      />,
    );

    expect(screen.getByRole('button', { name: 'Use SSO' })).toBeVisible();
    expect(screen.getByText('Or')).toBeVisible();

    rerender(
      <Login
        appName="Atelier"
        dividerLabel="Or use your login name"
        providers={<button type="button">Use SSO</button>}
      />,
    );

    expect(screen.getByText('Or use your login name')).toBeVisible();
  });

  test('accepts a custom title, aside and footer in the split layout', () => {
    render(
      <Login
        appName="Atelier"
        aside={<p>Team notes</p>}
        footer={<a href="/recover">Reset password</a>}
        title="Hello again"
        variant="split"
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Hello again' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Team notes')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Reset password' }),
    ).toHaveAttribute('href', '/recover');
  });
});
