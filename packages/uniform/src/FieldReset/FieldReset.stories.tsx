import type { Meta, StoryObj } from '@storybook/react-vite';

import { action } from 'storybook/actions';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { number, object, refineObject, string, veto } from '@fuf-stack/veto';

import Form from '../Form';
import Input from '../Input';
import RadioTabs from '../RadioTabs';
import Select from '../Select';
import SubmitButton from '../SubmitButton';
import TextArea from '../TextArea';
import FieldReset from './FieldReset';

const onSubmit = fn(action('onSubmit'));

const storageTierResetValue = 'standard';

const storageTierOptions = [
  { label: 'Archive', value: 'archive' },
  { label: 'Performance', value: 'performance' },
  { label: 'Standard', value: 'standard' },
];

// show the reset value as permanent help text below the field
const storageTierResetLabel = storageTierOptions.find(({ value }) => {
  return value === storageTierResetValue;
})?.label;

const FieldResetForm = ({
  always = false,
  requiredCpu = false,
}: {
  always?: boolean;
  requiredCpu?: boolean;
}) => {
  const validation = veto(
    refineObject(
      object({
        cpuCount: requiredCpu ? number().min(1) : number().min(1).optional(),
        memory: number().min(1).optional(),
        storageTier: string().optional(),
      }),
    )({
      custom: (data, ctx) => {
        if (Object.keys(data).length === 0) {
          ctx.addIssue({
            code: 'custom',
            message: 'Change at least one value',
          });
        }
      },
    }),
  );

  return (
    <Form
      className={{ form: 'min-w-60' }}
      onSubmit={onSubmit}
      validation={validation}
    >
      <div className="flex flex-col gap-4">
        <FieldReset
          include={always || requiredCpu ? 'always' : 'changed'}
          name="cpuCount"
          resetValue={4}
        >
          {({ transform, resetAction }) => {
            return (
              <Input
                debounceDelay={0}
                description="Current: 4 cores"
                endContent={
                  <span className="inline-flex shrink-0 items-center gap-2">
                    <span className="text-default-600 text-small">Cores</span>
                    {resetAction}
                  </span>
                }
                label="CPU count"
                name="cpuCount"
                transform={transform}
                type="number"
              />
            );
          }}
        </FieldReset>
        <FieldReset
          include={always ? 'always' : 'changed'}
          name="memory"
          resetValue={16}
        >
          {({ transform, resetAction }) => {
            return (
              <Input
                debounceDelay={0}
                description="Current: 16 GB"
                endContent={
                  <span className="inline-flex shrink-0 items-center gap-2">
                    <span className="text-default-600 text-small">GB</span>
                    {resetAction}
                  </span>
                }
                label="Memory"
                name="memory"
                transform={transform}
                type="number"
              />
            );
          }}
        </FieldReset>
        <FieldReset<unknown>
          include={always ? 'always' : 'changed'}
          name="storageTier"
          resetValue={storageTierResetValue}
        >
          {({ transform, resetAction }) => {
            return (
              <Select
                clearable={false}
                description={`Current: ${storageTierResetLabel}`}
                endContent={resetAction}
                label="Storage tier"
                name="storageTier"
                options={storageTierOptions}
                transform={transform}
              />
            );
          }}
        </FieldReset>
      </div>
      <div className="mt-4 flex justify-end">
        <SubmitButton />
      </div>
    </Form>
  );
};

const meta: Meta<typeof FieldReset> = {
  title: 'uniform/FieldReset',
  component: FieldReset,
  parameters: { a11y: { test: 'error' } },
  render: () => {
    return <FieldResetForm />;
  },
};

export default meta;
type Story = StoryObj<typeof FieldReset>;

export const Default: Story = {};

export const Changed: Story = {
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvasElement.querySelector('form')).toHaveAttribute(
        'data-form-is-valid',
        'false',
      );
    });
    await expect(canvas.getByText('Cores')).toBeVisible();
    await expect(canvas.getByText('GB')).toBeVisible();
    const cpu = canvas.getByRole('textbox', { name: /CPU count/ });
    const currentCpu = canvas.getByText('Current: 4 cores');
    await expect(cpu).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining(currentCpu.id),
    );
    await userEvent.clear(cpu);
    await userEvent.type(cpu, '8');
    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: 'Reset to original: cpuCount' }),
    ).toBeVisible();
    // the description keeps showing the current value while the field is changed
    await expect(canvas.getByText('Current: 4 cores')).toBeVisible();
    const reset = canvas.getByRole('button', {
      name: 'Reset to original: cpuCount',
    });
    await expect(reset.closest('[data-slot="input-wrapper"]')).toBe(
      cpu.closest('[data-slot="input-wrapper"]'),
    );

    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { cpuCount: 8 },
      expect.anything(),
    );
  },
};

export const Reset: Story = {
  play: async (context) => {
    await Changed.play?.(context);
    const canvas = within(context.canvasElement);
    const reset = canvas.getByRole('button', {
      name: 'Reset to original: cpuCount',
    });
    reset.focus();
    await expect(reset).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(
      canvas.getByRole('textbox', { name: /CPU count/ }),
    ).toHaveFocus();
    await expect(
      canvas.getByRole('textbox', { name: /CPU count/ }),
    ).toHaveValue('4');
    await waitFor(() => {
      expect(context.canvasElement.querySelector('form')).toHaveAttribute(
        'data-form-is-valid',
        'false',
      );
    });
  },
};

export const ResetSelect: Story = {
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const body = within(canvasElement?.parentElement as HTMLElement);

    // reset value is shown initially and as description, reset action is hidden
    await expect(canvas.getByText('Standard')).toBeVisible();
    await expect(canvas.getByText('Current: Standard')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Reset to original: storageTier' }),
    ).not.toBeInTheDocument();

    // change value
    await userEvent.click(
      body.getByTestId('storagetier_select_dropdown')
        .parentElement as HTMLElement,
      { delay: 100 },
    );
    await userEvent.click(
      body.getByTestId('storagetier_select_option_performance')
        .firstChild as HTMLElement,
      { delay: 100 },
    );
    await expect(canvas.getByText('Performance')).toBeVisible();
    await expect(canvas.getByText('Current: Standard')).toBeVisible();

    // changed value is submitted
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { storageTier: 'performance' },
      expect.anything(),
    );

    // reset to original value, menu stays closed
    await userEvent.click(
      canvas.getByRole('button', { name: 'Reset to original: storageTier' }),
    );
    await waitFor(() => {
      expect(canvas.getByText('Standard')).toBeVisible();
    });
    await expect(
      body.queryByTestId('storagetier_select_option_performance'),
    ).not.toBeInTheDocument();
  },
};

export const IncludeAlways: Story = {
  render: () => {
    return <FieldResetForm always />;
  },
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('textbox', { name: /CPU count/ }),
    ).toHaveValue('4');
    await expect(canvas.getByRole('textbox', { name: /Memory/ })).toHaveValue(
      '16',
    );
    await expect(canvas.getByText('Standard')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { cpuCount: 4, memory: 16, storageTier: 'standard' },
      expect.anything(),
    );
  },
};

export const ValidationError: Story = {
  render: () => {
    return <FieldResetForm requiredCpu />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cpu = canvas.getByRole('textbox', { name: /CPU count/ });
    await userEvent.clear(cpu);
    await userEvent.tab();
    await waitFor(() => {
      expect(canvas.getByText('Field is required')).toBeVisible();
    });
    // the validation error replaces the description while it is shown
    await expect(
      canvas.queryByText('Current: 4 cores'),
    ).not.toBeInTheDocument();
    const reset = canvas.getByRole('button', {
      name: 'Reset to original: cpuCount',
    });
    const inputWrapper = cpu.closest('[data-slot="input-wrapper"]');
    await expect(inputWrapper).not.toBeNull();
    await expect(inputWrapper).toContainElement(reset);
    await userEvent.click(reset);
    await expect(cpu).toHaveValue('4');
    await expect(cpu).toHaveFocus();
    await waitFor(() => {
      expect(canvas.queryByText('Field is required')).not.toBeInTheDocument();
    });
    await expect(canvas.getByText('Current: 4 cores')).toBeVisible();
  },
};

const descriptionResetValue = 'Primary database server';

const TextAreaFieldResetForm = () => {
  const validation = veto({
    description: string().optional(),
  });

  return (
    <Form
      className={{ form: 'min-w-60' }}
      onSubmit={onSubmit}
      validation={validation}
    >
      <FieldReset name="description" resetValue={descriptionResetValue}>
        {({ transform, resetAction }) => {
          return (
            <TextArea
              debounceDelay={0}
              description={`Current: ${descriptionResetValue}`}
              endContent={resetAction}
              label="Description"
              name="description"
              transform={transform}
            />
          );
        }}
      </FieldReset>
      <div className="mt-4 flex justify-end">
        <SubmitButton />
      </div>
    </Form>
  );
};

export const ResetTextArea: Story = {
  render: () => {
    return <TextAreaFieldResetForm />;
  },
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const description = canvas.getByRole('textbox', { name: /Description/ });

    // reset value is shown initially and as description, reset action is hidden
    await expect(description).toHaveValue(descriptionResetValue);
    await expect(
      canvas.getByText(`Current: ${descriptionResetValue}`),
    ).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Reset to original: description' }),
    ).not.toBeInTheDocument();

    // change value
    await userEvent.type(description, ' (EU)');
    await userEvent.tab();
    const reset = canvas.getByRole('button', {
      name: 'Reset to original: description',
    });
    await expect(reset.closest('[data-slot="input-wrapper"]')).toBe(
      description.closest('[data-slot="input-wrapper"]'),
    );

    // changed value is submitted
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { description: `${descriptionResetValue} (EU)` },
      expect.anything(),
    );

    // reset to original value and focus the text area
    await userEvent.click(reset);
    await expect(description).toHaveValue(descriptionResetValue);
    await expect(description).toHaveFocus();
    await expect(
      canvas.queryByRole('button', { name: 'Reset to original: description' }),
    ).not.toBeInTheDocument();
  },
};

const regionOptions = [
  { label: 'EU', value: 'eu' },
  { label: 'US', value: 'us' },
  { label: 'Asia', value: 'asia' },
];

const regionResetValue = 'eu';

const RadioTabsFieldResetForm = () => {
  const validation = veto({
    region: string().optional(),
  });

  return (
    <Form
      className={{ form: 'min-w-60' }}
      onSubmit={onSubmit}
      validation={validation}
    >
      <FieldReset<unknown> name="region" resetValue={regionResetValue}>
        {({ transform, resetAction }) => {
          return (
            <RadioTabs
              description={`Current: ${
                regionOptions.find(({ value }) => {
                  return value === regionResetValue;
                })?.label
              }`}
              endContent={resetAction}
              label="Region"
              name="region"
              options={regionOptions}
              transform={transform}
            />
          );
        }}
      </FieldReset>
      <div className="mt-4 flex justify-end">
        <SubmitButton />
      </div>
    </Form>
  );
};

export const ResetRadioTabs: Story = {
  render: () => {
    return <RadioTabsFieldResetForm />;
  },
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);

    // reset value is selected initially and shown as description, reset action is hidden
    await expect(canvas.getByRole('tab', { name: 'EU' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(canvas.getByText('Current: EU')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Reset to original: region' }),
    ).not.toBeInTheDocument();

    // change value
    await userEvent.click(canvas.getByRole('tab', { name: 'US' }));
    await expect(canvas.getByRole('tab', { name: 'US' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // changed value is submitted
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { region: 'us' },
      expect.anything(),
    );

    // reset to original value
    await userEvent.click(
      canvas.getByRole('button', { name: 'Reset to original: region' }),
    );
    await waitFor(() => {
      expect(canvas.getByRole('tab', { name: 'EU' })).toHaveAttribute(
        'aria-selected',
        'true',
      );
    });
    await expect(
      canvas.queryByRole('button', { name: 'Reset to original: region' }),
    ).not.toBeInTheDocument();
  },
};
