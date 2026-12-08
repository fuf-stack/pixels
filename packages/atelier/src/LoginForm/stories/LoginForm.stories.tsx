import type { Meta, StoryObj } from '@storybook/react-vite';

import { expect, fn, userEvent, within } from 'storybook/test';

import LoginForm from '../LoginForm';

const meta: Meta<typeof LoginForm> = {
  title: 'atelier/LoginForm',
  component: LoginForm,
  parameters: { a11y: { test: 'error' } },
  args: { onSignIn: fn() },
  decorators: [
    (Story) => {
      return (
        <div className="w-80">
          <Story />
        </div>
      );
    },
  ],
};
export default meta;
type Story = StoryObj<typeof LoginForm>;

export const Default: Story = {
  tags: ['visual'],
  parameters: { visual: { target: '[data-component="form"]' } },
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

export const LoginName: Story = {
  args: {
    usernameLabel: 'Login name',
    usernameRequiredMessage: 'Enter your login name',
    usernameType: 'text',
  },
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

export const InitialValues: Story = {
  args: {
    initialValues: { password: 'demo-password', username: 'ada' },
    usernameLabel: 'Login name',
    usernameType: 'text',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Login name')).toHaveValue('ada');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(args.onSignIn).toHaveBeenCalledWith({
      password: 'demo-password',
      username: 'ada',
    });
  },
};

export const Loading: Story = { args: { loading: true } };

export const Error: Story = {
  args: {
    errorMessage: 'We could not sign you in. Check your email and password.',
  },
};
