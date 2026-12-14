import { describe, expect, it, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'storybook/test';

import { string, veto } from '@fuf-stack/veto';

import Form from '../Form';
import { useFormContext } from '../hooks/useFormContext';
import { useWatchUserChange } from '../hooks/useWatchUserChange';
import * as stories from './stories/TextArea.stories';
import TextArea from './TextArea';

describe('Story Snapshots', () => {
  // autosizing geometry is verified by the browser story, jsdom only renders it
  storySnapshots({
    ...stories,
    Autosizing: { ...stories.Autosizing, play: undefined },
  });
});

// -----------------------------------------------------------------------------
// Behavior
// -----------------------------------------------------------------------------

const Reset = () => {
  const { reset } = useFormContext();
  return (
    <button onClick={() => reset({ value: 'reset' })} type="button">
      Reset
    </button>
  );
};

describe('Owned production textarea', () => {
  it('registers defaults, flushes multiline edits on blur and receives resets', async () => {
    const submit = vi.fn();
    render(
      <Form initialValues={{ value: 'initial' }} onSubmit={submit}>
        <TextArea debounceDelay={1000} label="Value" name="value" />
        <Reset />
        <button type="submit">Save</button>
      </Form>,
    );
    const input = screen.getByRole('textbox', { name: 'Value' });
    expect(input).toHaveValue('initial');
    await userEvent.clear(input);
    await userEvent.type(input, 'first{Enter}second');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(submit).toHaveBeenCalled());
    expect(submit.mock.calls[0][0]).toEqual({ value: 'first\nsecond' });
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(input).toHaveValue('reset');
  });

  it('focuses the actual textarea for invalid submissions and associates help/errors', async () => {
    render(
      <Form onSubmit={() => {}} validation={veto({ value: string() })}>
        <TextArea description="Help text" label="Value" name="value" />
        <button type="submit">Save</button>
      </Form>,
    );
    const input = screen.getByRole('textbox', { name: 'Value' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).not.toHaveAttribute('required');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Help text');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(input).toHaveFocus());
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const error = screen.getByTestId('value_error');
    expect(input).toHaveAccessibleDescription(`Help text ${error.textContent}`);
  });

  it('preserves public slot targets, explicit accessible names and wrapper focus', async () => {
    render(
      <Form onSubmit={() => {}}>
        <TextArea
          ariaLabel="Editor"
          className={{
            base: ['slot-base'],
            inputWrapper: 'slot-wrapper',
            input: 'slot-input',
            clearButton: 'unused-clear-slot',
          }}
          label="Visible"
          name="value"
        />
      </Form>,
    );
    const input = screen.getByRole('textbox', { name: 'Editor' });
    const wrapper = input.closest('[data-slot="input-wrapper"]');
    expect(input).toHaveClass('slot-input');
    expect(wrapper).toHaveClass('slot-wrapper');
    expect(input.closest('[data-slot="base"]')).toHaveClass('slot-base');
    // TextArea retains the clearButton slot type but has no clearable prop/action.
    expect(
      screen.queryByRole('button', { name: 'clear input' }),
    ).not.toBeInTheDocument();
    await userEvent.click(wrapper as HTMLElement);
    expect(input).toHaveFocus();
    expect(input.closest('[data-slot="base"]')).toHaveAttribute(
      'data-focus',
      'true',
    );
  });

  it('keeps disabled fields inert and preserves placeholder naming', async () => {
    render(
      <Form initialValues={{ value: 'initial' }} onSubmit={() => {}}>
        <TextArea disabled name="value" placeholder="Editor" />
      </Form>,
    );
    const input = screen.getByRole('textbox', { name: 'Editor' });
    expect(input).toBeDisabled();
    await userEvent.type(input, 'ignored');
    expect(input).toHaveValue('initial');
  });

  it('renders start and end content and converts values with transform', async () => {
    const submit = vi.fn();
    render(
      <Form initialValues={{ value: 'STORED' }} onSubmit={submit}>
        <TextArea
          debounceDelay={0}
          endContent={<span>end</span>}
          label="Value"
          name="value"
          startContent={<span>start</span>}
          transform={{
            toDisplayValue: (value) => String(value ?? '').toLowerCase(),
            toFormValue: (value) => value.toUpperCase(),
          }}
        />
        <button type="submit">Save</button>
      </Form>,
    );
    const input = screen.getByRole('textbox', { name: 'Value' });
    const innerWrapper = input.closest('[data-slot="inner-wrapper"]');
    expect(innerWrapper).toContainElement(screen.getByText('start'));
    expect(innerWrapper).toContainElement(screen.getByText('end'));
    expect(input).toHaveValue('stored');
    await userEvent.type(input, ' more');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(submit).toHaveBeenCalled());
    expect(submit.mock.calls[0][0]).toEqual({ value: 'STORED MORE' });
  });
});

describe('Debounce and transform', () => {
  const setup = (debounceDelay: number) => {
    const onChange = vi.fn();
    const WatchChanges = () => {
      useWatchUserChange({ onChange, watch: 'text' });
      return null;
    };

    render(
      <Form onSubmit={vi.fn()}>
        <TextArea
          debounceDelay={debounceDelay}
          label="Text"
          name="text"
          transform={{
            toDisplayValue: (value) => String(value ?? '').toLowerCase(),
            toFormValue: (value) => `${value}!`,
          }}
        />
        <WatchChanges />
      </Form>,
    );
    return {
      onChange,
      textArea: screen.getByRole('textbox', { name: 'Text' }),
    };
  };

  it('revalidates zero-delay edits before the next blur', async () => {
    render(
      <Form
        onSubmit={vi.fn()}
        validation={veto({ text: string().min(3, 'Too short') })}
        validationTrigger="onBlur"
      >
        <TextArea debounceDelay={0} label="Text" name="text" />
      </Form>,
    );
    const control = screen.getByRole('textbox', { name: 'Text' });

    fireEvent.change(control, { target: { value: 'a' } });
    fireEvent.blur(control);
    expect(await screen.findByText('Too short')).toBeVisible();

    fireEvent.change(control, { target: { value: 'abc' } });
    await waitFor(() => expect(screen.queryByText('Too short')).toBeNull());
  });

  it('writes the transformed value before blur at zero delay', () => {
    const { onChange, textArea } = setup(0);

    fireEvent.change(textArea, { target: { value: 'A' } });

    expect(textArea).toHaveValue('a!');
    expect(onChange.mock.calls[0][0]).toBe('A!');
  });

  it('commits the transformed value after the delay without blur', async () => {
    const { onChange, textArea } = setup(50);

    fireEvent.change(textArea, { target: { value: 'A' } });

    expect(textArea).toHaveValue('a!');
    expect(onChange).not.toHaveBeenCalled();
    await waitFor(() => expect(onChange).toHaveBeenCalledOnce());
    expect(onChange.mock.calls[0][0]).toBe('A!');
  });

  it('shows the transformed edit immediately and flushes the original conversion on blur', () => {
    const { onChange, textArea } = setup(1000);

    fireEvent.change(textArea, { target: { value: 'A' } });

    expect(textArea).toHaveValue('a!');
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.blur(textArea);

    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange.mock.calls[0][0]).toBe('A!');
  });
});
