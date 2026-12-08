import { useMemo } from 'react';

import Button from '@fuf-stack/pixels/Button';
import Form from '@fuf-stack/uniform/Form';
import Input from '@fuf-stack/uniform/Input';
import { any, string, veto } from '@fuf-stack/veto';

export interface LoginCredentials {
  /** Supplies the submitted password */
  password: string;
  /** Supplies the submitted username, an email address unless `usernameType` is `text` */
  username: string;
}

export interface LoginFormProps {
  /** Shows an authentication error above the submit button */
  errorMessage?: string;
  /** Fills the username and password fields when the form first renders */
  initialValues?: Partial<LoginCredentials>;
  /** Message shown when the username is not a valid email address; defaults to “Enter a valid email address” */
  invalidEmailMessage?: string;
  /** Disables the form and shows a pending submit button; defaults to false */
  loading?: boolean;
  /** Callback invoked with credentials when the valid form is submitted */
  onSignIn: (credentials: LoginCredentials) => void;
  /** Labels the password field; defaults to “Password” */
  passwordLabel?: string;
  /** Message shown when the password is empty; defaults to “Enter your password” */
  passwordRequiredMessage?: string;
  /** Labels the submit button; defaults to “Sign in” */
  submitLabel?: string;
  /** Labels the username field; defaults to “Email”, or “Username” when `usernameType` is `text` */
  usernameLabel?: string;
  /** Message shown when the username is empty; defaults to “Enter your email address”, or “Enter your username” when `usernameType` is `text` */
  usernameRequiredMessage?: string;
  /** Accepts any username with `text` instead of requiring an email address; defaults to `email` */
  usernameType?: 'email' | 'text';
}

const isFilled = (value: unknown) => {
  return typeof value === 'string' && value.trim().length > 0;
};

/**
 * Username and password form with native credential autofill.
 *
 * Validates the credentials with Veto and passes them to `onSignIn`. Text-mode
 * usernames and passwords are passed exactly as entered. Render it inside
 * `Login`, or use any other form there instead.
 */
const LoginForm = ({
  errorMessage = undefined,
  initialValues = undefined,
  invalidEmailMessage = 'Enter a valid email address',
  loading = false,
  onSignIn,
  passwordLabel = 'Password',
  passwordRequiredMessage = 'Enter your password',
  submitLabel = 'Sign in',
  usernameLabel = undefined,
  usernameRequiredMessage = undefined,
  usernameType = 'email',
}: LoginFormProps) => {
  const isEmail = usernameType === 'email';
  const label = usernameLabel ?? (isEmail ? 'Email' : 'Username');
  const requiredMessage =
    usernameRequiredMessage ??
    (isEmail ? 'Enter your email address' : 'Enter your username');

  const validation = useMemo(() => {
    const username = any().refine(isFilled, {
      abort: true,
      message: requiredMessage,
    });

    return veto({
      // keep the password exactly as entered, string() would trim surrounding spaces
      password: any().refine(
        (value: unknown) => {
          return typeof value === 'string' && value.length > 0;
        },
        { message: passwordRequiredMessage },
      ),
      username: isEmail
        ? username.pipe(string().email(invalidEmailMessage))
        : username,
    });
  }, [invalidEmailMessage, isEmail, passwordRequiredMessage, requiredMessage]);

  // pass the credentials on, ignoring repeated submits while sign-in is pending
  const handleSignIn = (data: Record<string, unknown>) => {
    if (loading) {
      return;
    }
    onSignIn({
      password: String(data.password),
      username: String(data.username),
    });
  };

  return (
    <Form
      className={{ form: 'space-y-5' }}
      debug={{ disable: true }}
      initialValues={initialValues}
      name="Sign in"
      onSubmit={handleSignIn}
      validation={validation}
    >
      <Input
        ariaLabel={label}
        autoComplete="username"
        debounceDelay={0}
        disabled={loading}
        label={label}
        name="username"
        type={isEmail ? 'email' : undefined}
      />
      <Input
        ariaLabel={passwordLabel}
        autoComplete="current-password"
        debounceDelay={0}
        disabled={loading}
        label={passwordLabel}
        name="password"
        type="password"
      />
      {errorMessage ? (
        <p className="text-sm text-danger-600" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <Button
        // darken instead of fading on hover, the faded primary misses 4.5:1 contrast
        className="w-full data-[hover=true]:opacity-100 data-[hover=true]:brightness-90"
        color="primary"
        disabled={loading}
        loading={loading}
        type="submit"
      >
        {submitLabel}
      </Button>
    </Form>
  );
};

export default LoginForm;
