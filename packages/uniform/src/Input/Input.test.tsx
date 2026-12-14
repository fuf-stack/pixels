import type { InputProps } from './Input';

import { describe, expect, it, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { string, veto } from '@fuf-stack/veto';

import Form from '../Form';
import { useFormContext } from '../hooks/useFormContext';
import Input from './Input';
import * as stories from './Input.stories';
import * as edgeCaseStories from './InputEdgeCases.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
  storySnapshots(edgeCaseStories);
});

const lowercaseTransform = {
  toDisplayValue: (value: unknown) => String(value ?? ''),
  toFormValue: (value: string) => value.toLowerCase(),
};

const FormValue = () => {
  const { watch } = useFormContext();
  return (
    <output data-testid="form-value">{String(watch('text') ?? '')}</output>
  );
};

const setup = (
  props: Partial<InputProps> = {},
  initialValues: Record<string, string> = {},
) => {
  render(
    <Form
      debug={{ disable: true }}
      initialValues={initialValues}
      onSubmit={vi.fn()}
    >
      <Input label="Text" name="text" {...props} />
      <FormValue />
    </Form>,
  );
  return {
    formValue: screen.getByTestId('form-value'),
    input: screen.getByTestId('text'),
  };
};

describe('Debounce and transform', () => {
  it('revalidates zero-delay edits before the next blur', async () => {
    render(
      <Form
        debug={{ disable: true }}
        onSubmit={vi.fn()}
        validation={veto({ text: string().min(3, 'Too short') })}
        validationTrigger="onBlur"
      >
        <Input debounceDelay={0} label="Text" name="text" />
      </Form>,
    );
    const control = screen.getByTestId('text');

    fireEvent.change(control, { target: { value: 'a' } });
    fireEvent.blur(control);
    expect(await screen.findByText('Too short')).toBeVisible();

    fireEvent.change(control, { target: { value: 'abc' } });
    await waitFor(() => expect(screen.queryByText('Too short')).toBeNull());
  });

  it('preserves spaces and embedded emoji in the transform story', () => {
    const { formValue, input } = setup({
      debounceDelay: 1000,
      transform: stories.WithValueTransform.args?.transform,
    });

    fireEvent.change(input, { target: { value: 'hello ' } });
    expect(input).toHaveValue('hello ');
    fireEvent.change(input, { target: { value: 'hello world 🤡 again' } });
    expect(input).toHaveValue('hello world 🤡 again');
    fireEvent.blur(input);

    expect(formValue.textContent).toBe('hello world 🤡 again 🤡');
  });

  it('updates the form immediately when debounceDelay is 0', () => {
    const { formValue, input } = setup({ debounceDelay: 0 });
    fireEvent.change(input, { target: { value: 'Hello' } });
    expect(input).toHaveValue('Hello');
    expect(formValue).toHaveTextContent('Hello');
  });

  it('shows the transformed form value when debounceDelay is 0 and the form value does not change', () => {
    const { formValue, input } = setup(
      { debounceDelay: 0, transform: lowercaseTransform },
      { text: 'a' },
    );
    fireEvent.change(input, { target: { value: 'A' } });
    expect(input).toHaveValue('a');
    expect(formValue).toHaveTextContent('a');
  });

  it('commits the first conversion even when the display loses information', async () => {
    const toFormValue = vi.fn((value: string) => `${value}!`);
    const { formValue, input } = setup({
      debounceDelay: 50,
      transform: {
        toDisplayValue: (value) => String(value ?? '').toLowerCase(),
        toFormValue,
      },
    });

    fireEvent.change(input, { target: { value: 'A' } });

    expect(input).toHaveValue('a!');
    expect(formValue).toBeEmptyDOMElement();
    await waitFor(() => expect(formValue).toHaveTextContent(/^A!$/));
    expect(toFormValue).toHaveBeenCalledOnce();
  });

  it('transforms the displayed value immediately and updates the form after the delay', async () => {
    const { formValue, input } = setup({
      debounceDelay: 200,
      transform: lowercaseTransform,
    });
    fireEvent.change(input, { target: { value: 'HeLLo' } });
    expect(input).toHaveValue('hello');
    expect(formValue).toBeEmptyDOMElement();
    await waitFor(() => expect(formValue).toHaveTextContent('hello'));
    expect(input).toHaveValue('hello');
  });
});
