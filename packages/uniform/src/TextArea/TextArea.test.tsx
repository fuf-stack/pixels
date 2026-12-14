import { describe, expect, it, vi } from 'vitest';

import storySnapshots from '@repo/storybook-config/story-snapshots';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { string, veto } from '@fuf-stack/veto';

import Form from '../Form';
import { useWatchUserChange } from '../hooks/useWatchUserChange';
import TextArea from './TextArea';
import * as stories from './TextArea.stories';

describe('Story Snapshots', () => {
  storySnapshots(stories);
});

describe('Debounce and transform', () => {
  const setup = (debounceDelay: number) => {
    const onChange = vi.fn();
    const WatchChanges = () => {
      useWatchUserChange({ onChange, watch: 'text' });
      return null;
    };

    render(
      <Form debug={{ disable: true }} onSubmit={vi.fn()}>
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
    return { onChange, textArea: screen.getByTestId('text') };
  };

  it('revalidates zero-delay edits before the next blur', async () => {
    render(
      <Form
        debug={{ disable: true }}
        onSubmit={vi.fn()}
        validation={veto({ text: string().min(3, 'Too short') })}
        validationTrigger="onBlur"
      >
        <TextArea debounceDelay={0} label="Text" name="text" />
      </Form>,
    );
    const control = screen.getByTestId('text');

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
