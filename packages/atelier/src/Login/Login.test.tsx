import { describe, expect, test, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import Login from './Login';
import * as stories from './stories/Login.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('Login', () => {
  test('submits credentials without navigation and supports autofill', async () => {
    const onSignIn = vi.fn();
    render(<Login appName="Atelier" onSignIn={onSignIn} />);
    const email = screen.getByLabelText('Email');
    const password = screen.getByLabelText('Password');
    expect(email).toHaveAttribute('autocomplete', 'username');
    expect(password).toHaveAttribute('autocomplete', 'current-password');
    fireEvent.change(email, { target: { value: 'ada@example.com' } });
    fireEvent.change(password, { target: { value: 'secret' } });
    fireEvent.submit(screen.getByTestId('sign_in'));
    await waitFor(() => {
      expect(onSignIn).toHaveBeenCalledWith({
        password: 'secret',
        username: 'ada@example.com',
      });
    });
  });

  test('passes the password exactly as entered', async () => {
    const onSignIn = vi.fn();
    render(<Login appName="Atelier" onSignIn={onSignIn} />);
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'ada@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: ' secret ' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));
    await waitFor(() => {
      expect(onSignIn).toHaveBeenCalledWith({
        password: ' secret ',
        username: 'ada@example.com',
      });
    });
  });

  test('prevents duplicate submissions while pending', () => {
    const onSignIn = vi.fn();
    render(<Login appName="Atelier" loading onSignIn={onSignIn} />);
    expect(screen.getByLabelText('Email')).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();
    fireEvent.submit(screen.getByTestId('sign_in'));
    expect(onSignIn).not.toHaveBeenCalled();
  });

  test('announces errors and accepts alternative sign-in and recovery content', () => {
    render(
      <Login
        appName="Atelier"
        errorMessage="Invalid credentials"
        footer={<a href="/recover">Reset password</a>}
        onSignIn={vi.fn()}
        providers={<button type="button">Use SSO</button>}
        variant="split"
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid credentials');
    expect(screen.getByRole('button', { name: 'Use SSO' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Reset password' }),
    ).toHaveAttribute('href', '/recover');
  });
});

test('rejects invalid credentials through Uniform validation', async () => {
  const onSignIn = vi.fn();
  render(<Login appName="Atelier" onSignIn={onSignIn} />);
  fireEvent.change(screen.getByLabelText('Email'), {
    target: { value: 'invalid-email' },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'secret' },
  });
  fireEvent.submit(screen.getByTestId('sign_in'));
  await waitFor(() => {
    expect(screen.getByText('Enter a valid email address')).toBeVisible();
  });
  expect(onSignIn).not.toHaveBeenCalled();
});

test('accepts a username that is not an email address', async () => {
  const onSignIn = vi.fn();
  render(
    <Login
      appName="Atelier"
      onSignIn={onSignIn}
      usernameLabel="Login name"
      usernameType="text"
    />,
  );
  const username = screen.getByLabelText('Login name');
  expect(username).toHaveAttribute('type', 'text');
  expect(username).toHaveAttribute('autocomplete', 'username');
  fireEvent.change(username, { target: { value: 'ada' } });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'secret' },
  });
  fireEvent.submit(screen.getByTestId('sign_in'));
  await waitFor(() => {
    expect(onSignIn).toHaveBeenCalledWith({
      password: 'secret',
      username: 'ada',
    });
  });
});

test('asks for a missing username by its label', async () => {
  const onSignIn = vi.fn();
  render(
    <Login
      appName="Atelier"
      onSignIn={onSignIn}
      usernameLabel="Login name"
      usernameType="text"
    />,
  );
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'secret' },
  });
  fireEvent.submit(screen.getByTestId('sign_in'));
  await waitFor(() => {
    expect(screen.getByText('Enter your login name')).toBeVisible();
  });
  expect(onSignIn).not.toHaveBeenCalled();
});
