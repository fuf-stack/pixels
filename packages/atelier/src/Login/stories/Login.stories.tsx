import type { Meta, StoryObj } from '@storybook/react-vite';

import { expect, fn, userEvent, within } from 'storybook/test';

import Login from '../Login';

const meta: Meta<typeof Login> = {
  title: 'atelier/Login',
  component: Login,
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
  args: { appName: 'Atelier', onSignIn: fn() },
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
    errorMessage: 'We could not sign you in. Check your email and password.',
  },
};
export const LoginName: Story = {
  args: { usernameLabel: 'Login name', usernameType: 'text' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Login name'), 'ada');
    await userEvent.type(canvas.getByLabelText('Password'), 'demo-password');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(args.onSignIn).toHaveBeenCalledWith({
      password: 'demo-password',
      username: 'ada',
    });
  },
};
export const Loading: Story = { args: { loading: true } };
export const SubmitCredentials: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Email'), 'ada@example.com');
    await userEvent.type(canvas.getByLabelText('Password'), 'demo-password');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(args.onSignIn).toHaveBeenCalledWith({
      password: 'demo-password',
      username: 'ada@example.com',
    });
  },
};

export const DarkSplit: Story = {
  args: {
    errorMessage: 'Check your email and password, then try again.',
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
