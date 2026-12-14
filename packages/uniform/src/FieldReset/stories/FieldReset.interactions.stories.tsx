import type { Story } from './FieldReset.storySetup';

import { expect, userEvent, waitFor, within } from 'storybook/test';

import { string, veto } from '@fuf-stack/veto';

import Form from '../../Form';
import RadioTabs from '../../RadioTabs';
import SubmitButton from '../../SubmitButton';
import TextArea from '../../TextArea';
import FieldReset from '../FieldReset';
import { onSubmit, meta as sharedMeta } from './FieldReset.storySetup';

const meta: typeof sharedMeta = {
  ...sharedMeta,
  title: 'uniform/FieldReset/Interactions',
};

export default meta;

export const Changed: Story = {
  tags: ['visual'],
  parameters: {
    visual: {
      target: '[data-component="field-reset"]:has(input[name="cpuCount"])',
    },
  },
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
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ cpuCount: 8 }, expect.anything());
    });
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

const descriptionResetValue = 'Primary database server';

// The default success submit button fails color contrast, ignored for now
const ignoreColorContrast = {
  a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
};

const TextAreaFieldResetForm = () => {
  return (
    <Form
      className={{ form: 'min-w-60' }}
      onSubmit={onSubmit}
      validation={veto({ description: string().optional() })}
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
  parameters: ignoreColorContrast,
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

const regionResetLabel = regionOptions.find(({ value }) => {
  return value === regionResetValue;
})?.label;

const RadioTabsFieldResetForm = () => {
  return (
    <Form
      className={{ form: 'min-w-60' }}
      onSubmit={onSubmit}
      validation={veto({ region: string().optional() })}
    >
      <FieldReset<unknown> name="region" resetValue={regionResetValue}>
        {({ transform, resetAction }) => {
          return (
            <RadioTabs
              description={`Current: ${regionResetLabel}`}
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
  parameters: ignoreColorContrast,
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

    // change value, the reset action joins the tab surface
    await userEvent.click(canvas.getByRole('tab', { name: 'US' }));
    const reset = canvas.getByRole('button', {
      name: 'Reset to original: region',
    });
    await expect(reset.closest('[data-slot="base"]')).toBe(
      canvas.getByRole('tablist').closest('[data-slot="base"]'),
    );

    // changed value is submitted
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(onSubmit).toHaveBeenCalledWith(
      { region: 'us' },
      expect.anything(),
    );

    // reset to original value
    await userEvent.click(reset);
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
