import type { Meta, StoryObj } from '@storybook/react-vite';

import { FaRegCommentDots } from 'react-icons/fa';

import { action } from 'storybook/actions';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { string, veto } from '@fuf-stack/veto';

import Form from '../Form';
import { useFormContext } from '../hooks/useFormContext';
import SubmitButton from '../SubmitButton';
import TextArea from './TextArea';

const onSubmit = fn(action('onSubmit'));

const meta: Meta<typeof TextArea> = {
  title: 'uniform/TextArea',
  component: TextArea,
  decorators: [
    (Story, { parameters }) => {
      return (
        <Form
          className={{ form: 'min-w-60' }}
          onSubmit={onSubmit}
          {...(parameters?.formProps ?? {})}
        >
          <Story />
          <div className="mt-4 flex justify-end">
            <SubmitButton />
          </div>
        </Form>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  args: {
    name: 'textareaField',
  },
};

export const WithDescription: Story = {
  args: {
    description: 'Shown below the field as permanent help text',
    label: 'Some Label',
    name: 'textareaField',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText('Shown below the field as permanent help text'),
    ).toBeVisible();
  },
};

export const WithInitialValue: Story = {
  parameters: {
    formProps: {
      initialValues: {
        textareaField:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
      },
    },
  },
  args: {
    name: 'textareaField',
  },
};

export const Disabled: Story = {
  parameters: {
    formProps: {
      initialValues: { textareaField: 'This value is left out on submit.' },
    },
  },
  args: {
    disabled: true,
    label: 'Disabled text',
    name: 'textareaField',
  },
};

export const ReadOnly: Story = {
  parameters: {
    formProps: {
      initialValues: { textareaField: 'This value is submitted unchanged.' },
    },
  },
  args: {
    label: 'Read-only text',
    name: 'textareaField',
    readOnly: true,
  },
};

const requiredValidation = veto({
  textareaField: string(),
});

export const Required: Story = {
  parameters: { formProps: { validation: requiredValidation } },
  args: {
    label: 'Text Area',
    name: 'textareaField',
  },
};

const validation = veto({
  textareaField: string({ min: 2 }).regex(
    /^[a-z0-9\s]+$/i,
    'Must only contain alphanumeric characters and spaces.',
  ),
});

export const Invalid: Story = {
  parameters: {
    formProps: { validation },
  },
  args: {
    label: 'Text Area',
    name: 'textareaField',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId('textareafield');
    await userEvent.type(input, 'invälid', {
      delay: 100,
    });
    // Blur so validation is triggered immediately
    input.blur();

    // Wait because of value debounce
    await waitFor(() => {
      expect(input.getAttribute('aria-invalid')).toBe('true');
      expect(canvas.getByTestId('textareafield_error')).toBeVisible();
    });
  },
};

export const WithStartAndEndContent: Story = {
  args: {
    endContent: <span className="text-default-400 text-small">max. 500</span>,
    label: 'Comment',
    name: 'textareaField',
    startContent: <FaRegCommentDots aria-hidden="true" />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('max. 500')).toBeVisible();
  },
};

export const WithValueTransform: Story = {
  parameters: {
    formProps: {
      initialValues: { tags: ['design', 'frontend'] },
    },
  },
  args: {
    debounceDelay: 0,
    label: 'Tags (one per line, stored as array)',
    name: 'tags',
    transform: {
      // Form stores an array of tags, display one tag per line
      toDisplayValue: (value) => {
        return Array.isArray(value) ? value.join('\n') : '';
      },
      // Split lines into tags, keeping empty lines so typing round-trips
      toFormValue: (value: string) => {
        return value === '' ? [] : value.split('\n');
      },
    },
  },
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const textarea = canvas.getByTestId('tags');
    await expect(textarea).toHaveValue('design\nfrontend');
    await userEvent.type(textarea, '{enter}testing');
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        { tags: ['design', 'frontend', 'testing'] },
        expect.anything(),
      );
    });
  },
};

const StoredText = () => {
  const { watch } = useFormContext();
  return (
    <output aria-label="Stored value">{String(watch('message') ?? '')}</output>
  );
};

export const DebouncedTransform: Story = {
  args: {
    debounceDelay: 3000,
    label: 'Message',
    name: 'message',
    placeholder: 'Type a message',
    transform: {
      toDisplayValue: (value) => {
        return String(value ?? '');
      },
      toFormValue: (value) => {
        return value.toLowerCase();
      },
    },
  },
  render: (args) => {
    return (
      <>
        <TextArea {...args} />
        <div className="flex gap-2">
          <span>Stored value</span>
          <StoredText />
        </div>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole('textbox', { name: 'Message' });
    const stored = canvas.getByLabelText('Stored value');

    await userEvent.type(textarea, 'HeLLo');
    await expect(textarea).toHaveValue('hello');
    await expect(stored).toBeEmptyDOMElement();
    await userEvent.tab();
    await expect(stored).toHaveTextContent('hello');
  },
};
