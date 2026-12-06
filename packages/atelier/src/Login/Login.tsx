import type { ReactNode } from 'react';

import { useId, useMemo } from 'react';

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

export interface LoginProps {
  /** Shows the application name above the login form */
  appName: string;
  /** Replaces the default introduction beside the form in the split layout */
  aside?: ReactNode;
  /** Adds classes to the outer layout */
  className?: string;
  /** Shows supporting text below the heading; defaults to a sentence naming the username field */
  description?: string;
  /** Shows an authentication error above the submit button */
  errorMessage?: string;
  /** Shows content below the form, such as account recovery links */
  footer?: ReactNode;
  /** Disables the form and shows a pending submit button; defaults to false */
  loading?: boolean;
  /** Callback invoked with credentials when the valid login form is submitted */
  onSignIn: (credentials: LoginCredentials) => void;
  /** Shows alternative sign-in actions above the username form */
  providers?: ReactNode;
  /** Labels the submit button; defaults to “Sign in” */
  submitLabel?: string;
  /** Sets the login heading; defaults to “Welcome back” */
  title?: string;
  /** Labels the username field; defaults to “Email”, or “Username” when `usernameType` is `text` */
  usernameLabel?: string;
  /** Accepts any username with `text` instead of requiring an email address; defaults to `email` */
  usernameType?: 'email' | 'text';
  /** Selects a centered form or split introduction layout; defaults to centered */
  variant?: 'centered' | 'split';
}

// keep the password exactly as entered, string() would trim surrounding spaces
const passwordValidation = any().refine(
  (value: unknown) => {
    return typeof value === 'string' && value.length > 0;
  },
  { message: 'Enter your password' },
);

/** A backend-independent login page with native credential autofill. */
const Login = ({
  appName,
  aside = undefined,
  className = '',
  description = undefined,
  errorMessage = undefined,
  footer = undefined,
  loading = false,
  onSignIn,
  providers = undefined,
  submitLabel = 'Sign in',
  title = 'Welcome back',
  usernameLabel = undefined,
  usernameType = 'email',
  variant = 'centered',
}: LoginProps) => {
  const id = useId();

  const isEmail = usernameType === 'email';
  const label = usernameLabel ?? (isEmail ? 'Email' : 'Username');
  const labelText = label.toLowerCase();
  const intro =
    description ??
    (isEmail
      ? 'Sign in with your email address and password.'
      : `Sign in with your ${labelText} and password.`);

  const validation = useMemo(() => {
    return veto({
      password: passwordValidation,
      username: isEmail
        ? string().email('Enter a valid email address')
        : any().refine(
            (value: unknown) => {
              return typeof value === 'string' && value.trim().length > 0;
            },
            { message: `Enter your ${labelText}` },
          ),
    });
  }, [isEmail, labelText]);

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
    <div
      className={`grid min-h-screen w-full bg-background text-foreground ${variant === 'split' ? 'md:grid-cols-2' : ''} ${className}`}
    >
      {variant === 'split' ? (
        <aside className="hidden flex-col justify-between bg-primary-50 p-12 text-primary-900 md:flex">
          <span className="text-sm font-semibold">{appName}</span>
          {aside ?? (
            <div className="max-w-md">
              <p className="mb-5 text-xs font-semibold tracking-widest uppercase">
                Your shared workspace
              </p>
              <h2 className="text-4xl leading-tight font-semibold tracking-tight">
                A good place to tinker together
              </h2>
              <p className="mt-6 text-base leading-relaxed">
                Everything your team is working on, in one place. Sign in and
                pick up where you left off.
              </p>
            </div>
          )}
          <p className="text-xs">
            Questions about your account? The people who run this workspace can
            help.
          </p>
        </aside>
      ) : null}
      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-10 text-sm font-semibold">{appName}</div>
          <h1
            className="text-3xl font-semibold tracking-tight"
            id={`${id}-title`}
          >
            {title}
          </h1>
          <p className="mt-2 text-sm text-default-600">{intro}</p>
          {providers ? (
            <div className="mt-8">
              {providers}
              <div className="my-6 flex items-center gap-3 text-xs text-default-500">
                <span className="h-px flex-1 bg-default-200" />
                Or continue with {labelText}
                <span className="h-px flex-1 bg-default-200" />
              </div>
            </div>
          ) : null}
          <Form
            className={{ form: 'mt-8 space-y-5' }}
            debug={{ disable: true }}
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
              ariaLabel="Password"
              autoComplete="current-password"
              debounceDelay={0}
              disabled={loading}
              label="Password"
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
          {footer ? (
            <div className="mt-6 text-center text-sm text-default-600">
              {footer}
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
};

export default Login;
