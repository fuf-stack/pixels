import { describe, expect, test, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import LoginForm from './LoginForm';
import * as stories from './stories/LoginForm.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('LoginForm in email mode', () => {
  test('submits credentials without navigation and supports autofill', async () => {
    const onSignIn = vi.fn();
    render(<LoginForm onSignIn={onSignIn} />);

    const email = screen.getByLabelText('Email');
    const password = screen.getByLabelText('Password');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('autocomplete', 'username');
    expect(password).toHaveAttribute('type', 'password');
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
    render(<LoginForm onSignIn={onSignIn} />);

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

  test('rejects an invalid email address with the default message', async () => {
    const onSignIn = vi.fn();
    render(<LoginForm onSignIn={onSignIn} />);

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

  test('shows custom validation messages', async () => {
    const onSignIn = vi.fn();
    render(
      <LoginForm
        invalidEmailMessage="Check the email address"
        onSignIn={onSignIn}
        passwordRequiredMessage="Password missing"
      />,
    );

    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'invalid-email' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(screen.getByText('Check the email address')).toBeVisible();
    });
    expect(screen.getByText('Password missing')).toBeVisible();
    expect(onSignIn).not.toHaveBeenCalled();
  });

  test('asks for a missing email address', async () => {
    const onSignIn = vi.fn();
    render(<LoginForm onSignIn={onSignIn} />);

    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'secret' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(screen.getByText('Enter your email address')).toBeVisible();
    });
    expect(onSignIn).not.toHaveBeenCalled();
  });
});

describe('LoginForm in text mode', () => {
  test('accepts a username that is not an email address, untrimmed', async () => {
    const onSignIn = vi.fn();
    render(
      <LoginForm
        onSignIn={onSignIn}
        usernameLabel="Login name"
        usernameType="text"
      />,
    );

    const username = screen.getByLabelText('Login name');
    expect(username).toHaveAttribute('type', 'text');
    expect(username).toHaveAttribute('autocomplete', 'username');

    fireEvent.change(username, { target: { value: ' ada ' } });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'secret' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(onSignIn).toHaveBeenCalledWith({
        password: 'secret',
        username: ' ada ',
      });
    });
  });

  test('asks for a missing username with the default label and message', async () => {
    const onSignIn = vi.fn();
    render(<LoginForm onSignIn={onSignIn} usernameType="text" />);

    fireEvent.change(screen.getByLabelText('Username'), {
      target: { value: '   ' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'secret' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(screen.getByText('Enter your username')).toBeVisible();
    });
    expect(onSignIn).not.toHaveBeenCalled();
  });

  test('shows a custom missing-username message as written', async () => {
    const onSignIn = vi.fn();
    render(
      <LoginForm
        onSignIn={onSignIn}
        usernameLabel="Staff ID"
        usernameRequiredMessage="Enter your Staff ID"
        usernameType="text"
      />,
    );

    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'secret' },
    });
    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(screen.getByText('Enter your Staff ID')).toBeVisible();
    });
    expect(onSignIn).not.toHaveBeenCalled();
  });
});

describe('LoginForm initial values', () => {
  test('starts with the given credentials and submits them unchanged', async () => {
    const onSignIn = vi.fn();
    render(
      <LoginForm
        initialValues={{ password: 'secret', username: 'ada' }}
        onSignIn={onSignIn}
        usernameType="text"
      />,
    );

    expect(screen.getByLabelText('Username')).toHaveValue('ada');
    expect(screen.getByLabelText('Password')).toHaveValue('secret');

    fireEvent.submit(screen.getByTestId('sign_in'));

    await waitFor(() => {
      expect(onSignIn).toHaveBeenCalledWith({
        password: 'secret',
        username: 'ada',
      });
    });
  });

  test('starts with only the username, such as the last sign-in', () => {
    render(
      <LoginForm
        initialValues={{ username: 'ada@example.com' }}
        onSignIn={vi.fn()}
      />,
    );

    expect(screen.getByLabelText('Email')).toHaveValue('ada@example.com');
    expect(screen.getByLabelText('Password')).toHaveValue('');
  });

  test('starts empty without initial values', () => {
    render(<LoginForm onSignIn={vi.fn()} />);

    expect(screen.getByLabelText('Email')).toHaveValue('');
    expect(screen.getByLabelText('Password')).toHaveValue('');
  });
});

describe('LoginForm state', () => {
  test('ignores submits while sign-in is pending', () => {
    const onSignIn = vi.fn();
    render(<LoginForm loading onSignIn={onSignIn} />);

    expect(screen.getByLabelText('Email')).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();

    fireEvent.submit(screen.getByTestId('sign_in'));

    expect(onSignIn).not.toHaveBeenCalled();
  });

  test('announces errors and labels the submit button', () => {
    render(
      <LoginForm
        errorMessage="Invalid credentials"
        onSignIn={vi.fn()}
        passwordLabel="Passphrase"
        submitLabel="Continue"
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Invalid credentials');
    expect(screen.getByLabelText('Passphrase')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Continue' }),
    ).toBeInTheDocument();
  });
});
