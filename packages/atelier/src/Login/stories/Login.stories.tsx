import type { Meta, StoryObj } from '@storybook/react-vite';

import { expect, fn, userEvent, within } from 'storybook/test';

import Button from '@fuf-stack/pixels/Button';

import { LoginForm } from '../../LoginForm';
import Login from '../Login';

const onSignIn = fn();

const meta: Meta<typeof Login> = {
  title: 'atelier/Login',
  component: Login,
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
  args: { appName: 'Atelier', children: <LoginForm onSignIn={onSignIn} /> },
};
export default meta;
type Story = StoryObj<typeof Login>;

export const Centered: Story = {
  tags: ['visual'],
  parameters: { visual: { capture: 'viewport' } },
};
export const Split: Story = {
  tags: ['visual'],
  parameters: { visual: { capture: 'viewport' } },
  args: { variant: 'split' },
};
export const Error: Story = {
  tags: ['visual'],
  parameters: { visual: { capture: 'viewport' } },
  args: {
    children: (
      <LoginForm
        errorMessage="We could not sign you in. Check your email and password."
        onSignIn={onSignIn}
      />
    ),
  },
};

export const LoginName: Story = {
  args: {
    children: (
      <LoginForm
        onSignIn={onSignIn}
        usernameLabel="Login name"
        usernameRequiredMessage="Enter your login name"
        usernameType="text"
      />
    ),
    description: 'Sign in with your login name and password.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    onSignIn.mockClear();
    await userEvent.type(canvas.getByLabelText('Login name'), 'ada');
    await userEvent.type(canvas.getByLabelText('Password'), 'demo-password');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(onSignIn).toHaveBeenCalledWith({
      password: 'demo-password',
      username: 'ada',
    });
  },
};

export const WithProviders: Story = {
  args: {
    dividerLabel: 'Or continue with email',
    footer: <a href="#recover">Forgot your password?</a>,
    providers: (
      <Button className="w-full" type="button" variant="bordered">
        Continue with SSO
      </Button>
    ),
  },
};

export const CustomForm: Story = {
  args: {
    children: (
      <form aria-label="Access code" className="space-y-3">
        <label className="block space-y-1.5 text-sm" htmlFor="access-code">
          <span>Access code</span>
          <input
            className="w-full rounded-medium border border-default-300 px-3 py-2"
            name="code"
          />
        </label>
        <Button className="w-full" color="primary" type="submit">
          Continue
        </Button>
      </form>
    ),
    description: 'Enter the access code from your invitation.',
  },
};

export const DarkSplit: Story = {
  args: {
    children: (
      <LoginForm
        errorMessage="Check your email and password, then try again."
        onSignIn={onSignIn}
      />
    ),
    variant: 'split',
  },
  decorators: [
    (Story) => {
      return (
        <div className="dark bg-background text-foreground">
          <Story />
        </div>
      );
    },
  ],
};
