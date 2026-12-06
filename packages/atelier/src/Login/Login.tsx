import type { ReactNode } from 'react';

import { useId } from 'react';

export interface LoginProps {
  /** Shows the application name above the heading */
  appName: string;
  /** Replaces the default introduction beside the form in the split layout */
  aside?: ReactNode;
  /** Sign-in form below the heading, such as `LoginForm` */
  children?: ReactNode;
  /** Adds classes to the outer layout */
  className?: string;
  /** Shows supporting text below the heading; defaults to “Sign in to your account.” */
  description?: string;
  /** Labels the divider between `providers` and the form; defaults to “Or” */
  dividerLabel?: string;
  /** Shows content below the form, such as account recovery links */
  footer?: ReactNode;
  /** Shows alternative sign-in actions above the form */
  providers?: ReactNode;
  /** Sets the login heading; defaults to “Welcome back” */
  title?: string;
  /** Selects a centered form or split introduction layout; defaults to centered */
  variant?: 'centered' | 'split';
}

/**
 * A backend-independent login page frame.
 *
 * Shows the app name, heading and description, alternative sign-in
 * `providers`, the sign-in form passed as `children` and a `footer`. Pass
 * `LoginForm` for username and password sign-in, or any other form.
 */
const Login = ({
  appName,
  aside = undefined,
  children = undefined,
  className = '',
  description = 'Sign in to your account.',
  dividerLabel = 'Or',
  footer = undefined,
  providers = undefined,
  title = 'Welcome back',
  variant = 'centered',
}: LoginProps) => {
  const id = useId();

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
          <p className="mt-2 text-sm text-default-600">{description}</p>
          {providers ? (
            <div className="mt-8">
              {providers}
              <div className="my-6 flex items-center gap-3 text-xs text-default-500">
                <span className="h-px flex-1 bg-default-200" />
                {dividerLabel}
                <span className="h-px flex-1 bg-default-200" />
              </div>
            </div>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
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
