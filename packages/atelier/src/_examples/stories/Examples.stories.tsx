import type { DataTableProps } from '@fuf-stack/megapixels/DataTable';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AtelierNavigation } from '../../core';

import { useState } from 'react';

import { expect, userEvent, waitFor, within } from 'storybook/test';

import DataTable from '@fuf-stack/megapixels/DataTable';
import Button from '@fuf-stack/pixels/Button';
import Card from '@fuf-stack/pixels/Card';
import Menu from '@fuf-stack/pixels/Menu';
import Progress from '@fuf-stack/pixels/Progress';
import Tabs from '@fuf-stack/pixels/Tabs';

import { Frame } from '../../Frame';
import { Login } from '../../Login';
import { LoginForm } from '../../LoginForm';

const NavIcon = ({ path }: { path: string }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d={path} />
    </svg>
  );
};

const navigation: AtelierNavigation = [
  {
    id: 'workspace',
    items: [
      {
        icon: (
          <NavIcon path="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
        ),
        id: 'overview',
        label: 'Overview',
        to: '/',
      },
      {
        icon: (
          <NavIcon path="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20" />
        ),
        id: 'analytics',
        label: 'Analytics',
        to: '/analytics',
      },
      {
        badge: '6',
        icon: <NavIcon path="M3 7h18v14H3zM3 7V3h7l3 4" />,
        id: 'projects',
        label: 'Projects',
        to: '/projects',
      },
      {
        icon: <NavIcon path="M3 12h4l3-8 4 16 3-8h4" />,
        id: 'activity',
        label: 'Activity',
        to: '/activity',
      },
    ],
    label: 'Workspace',
  },
  {
    id: 'manage',
    items: [
      {
        icon: (
          <NavIcon path="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8M17 4a4 4 0 0 1 0 7M22 21v-2a4 4 0 0 0-3-4" />
        ),
        id: 'team',
        label: 'Team',
        to: '/team',
      },
      {
        icon: <NavIcon path="M4 6h16M4 12h16M4 18h16M8 3v6M16 9v6M10 15v6" />,
        id: 'settings',
        label: 'Settings',
        to: '/settings',
      },
    ],
    label: 'Manage',
  },
];

const projects = [
  {
    name: 'Website refresh',
    progress: 72,
    status: 'In progress',
    team: 'Design',
  },
  {
    name: 'Customer portal',
    progress: 90,
    status: 'In review',
    team: 'Engineering',
  },
  {
    name: 'Brand guidelines',
    progress: 48,
    status: 'In progress',
    team: 'Design',
  },
  {
    name: 'Autumn campaign',
    progress: 16,
    status: 'Planning',
    team: 'Marketing',
  },
  {
    name: 'Component library',
    progress: 64,
    status: 'In progress',
    team: 'Engineering',
  },
  { name: 'Team handbook', progress: 85, status: 'In review', team: 'People' },
];

const projectColumns: DataTableProps<(typeof projects)[number]>['columns'] = [
  { accessorKey: 'name', enableSorting: true, header: 'Project' },
  { accessorKey: 'team', enableSorting: true, header: 'Team' },
  {
    accessorKey: 'status',
    cell: ({ row }) => {
      return (
        <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs text-primary-700">
          {row.original.status}
        </span>
      );
    },
    header: 'Status',
  },
  {
    accessorKey: 'progress',
    cell: ({ row }) => {
      return (
        <span className="inline-flex items-center gap-2">
          <Progress
            ariaLabel={`${row.original.name} progress`}
            className={{ base: 'w-20' }}
            percent={row.original.progress}
            size="sm"
          />
          <span className="text-xs text-default-600">
            {row.original.progress}%
          </span>
        </span>
      );
    },
    header: 'Progress',
  },
];

const ProjectList = () => {
  return (
    <Card
      className={{ base: 'overflow-hidden rounded-xl', body: 'px-5 pt-0 pb-3' }}
      header="Current projects"
    >
      <DataTable
        className={{ tableWrapper: 'overflow-x-auto', td: 'whitespace-nowrap' }}
        columns={projectColumns}
        data={projects}
        features={{
          columnVisibility: true,
          pagination: { pageSizeOptions: [5, 10] },
          search: {
            columns: [{ column: 'name', placeholder: 'Search projects…' }],
          },
        }}
        testId="projects"
      />
    </Card>
  );
};

const Overview = () => {
  return (
    <div className="space-y-8">
      <p className="-mt-4 text-sm text-default-600">
        Here is what your teams are working on right now.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { detail: 'Across 4 teams', label: 'Active projects', value: '6' },
          {
            detail: '24 completed this week',
            label: 'Tasks completed',
            value: '128',
          },
          {
            detail: 'Design, Engineering, Marketing and People',
            label: 'Team members',
            value: '12',
          },
        ].map((metric) => {
          return (
            <Card
              key={metric.label}
              className={{ base: 'rounded-xl', body: 'p-5' }}
            >
              <p className="text-sm text-default-600">{metric.label}</p>
              <p className="my-3 text-3xl font-semibold tracking-tight">
                {metric.value}
              </p>
              <p className="text-xs text-default-500">{metric.detail}</p>
            </Card>
          );
        })}
      </div>
      <ProjectList />
    </div>
  );
};

const AnalyticsOverview = ({
  portalContainer = undefined,
}: {
  portalContainer?: Element;
}) => {
  const [view, setView] = useState('Overview');
  const [period, setPeriod] = useState('Monthly');
  const values =
    period === 'Monthly'
      ? [28, 52, 36, 18, 44, 25, 27, 32, 12, 45, 39, 34]
      : [22, 38, 30, 49, 35, 55, 42];
  const labels =
    period === 'Monthly'
      ? [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ]
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const expenses = view === 'Expenses';
  const body = (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Revenue',
            trend: '+3.3%',
            value: period === 'Monthly' ? '$228,441' : '$28,441',
          },
          {
            label: 'Expenses',
            trend: '−2.1%',
            value: period === 'Monthly' ? '$25,108' : '$3,138',
          },
          {
            label: 'Sales',
            trend: '+3.3%',
            value: period === 'Monthly' ? '458' : '57',
          },
          {
            label: 'Profit',
            trend: '+4.1%',
            value: period === 'Monthly' ? '$203,333' : '$25,303',
          },
        ]
          .filter((metric) => {
            return (
              view === 'Overview' ||
              (expenses
                ? metric.label === 'Expenses' || metric.label === 'Profit'
                : metric.label === 'Revenue' || metric.label === 'Sales')
            );
          })
          .map((metric) => {
            return (
              <Card
                key={metric.label}
                className={{
                  base: 'rounded-2xl border-0 bg-content2',
                  body: 'p-5',
                }}
              >
                <p className="text-sm text-default-600">{metric.label}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="text-2xl font-semibold tracking-tight">
                    {metric.value}
                  </p>
                  <span className="rounded-full bg-success-100 px-2 py-1 text-xs font-medium text-success-800">
                    {metric.trend}
                  </span>
                </div>
              </Card>
            );
          })}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <figure className="rounded-2xl bg-content2 p-6">
          <figcaption className="font-semibold">
            {expenses ? 'Expense' : 'Sales'} performance
          </figcaption>
          <p className="mt-4 text-2xl font-semibold">
            {expenses ? '$25,108' : '$28,441'}
            <span className="ml-3 text-xs font-medium text-default-600">
              {period} sample
            </span>
          </p>
          <div
            aria-label={`${period} ${expenses ? 'expense' : 'sales'} chart; values in the data table below`}
            className="mt-8 flex h-44 items-end justify-between gap-2 border-b border-default-300"
            role="img"
          >
            {values.map((value, index) => {
              return (
                <div
                  key={labels[index]}
                  className="flex h-full min-w-0 flex-1 items-end justify-center"
                >
                  <span
                    className="w-5 rounded-t-full bg-primary"
                    style={{ height: `${(value / 60) * 100}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="mt-3 flex justify-between gap-2 text-xs text-default-600"
          >
            {labels.map((label) => {
              return (
                <span key={label} className="flex-1 text-center">
                  {label}
                </span>
              );
            })}
          </div>
          <details className="mt-5 text-xs text-default-600">
            <summary className="cursor-pointer">View chart data</summary>
            <table className="mt-3 w-full text-left">
              <caption className="sr-only">
                {period} performance data in thousands of dollars
              </caption>
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Amount ($k)</th>
                </tr>
              </thead>
              <tbody>
                {values.map((value, index) => {
                  return (
                    <tr key={labels[index]}>
                      <th className="py-1 font-normal" scope="row">
                        {labels[index]}
                      </th>
                      <td>{value}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </details>
        </figure>
        <figure className="rounded-2xl bg-content2 p-6">
          <figcaption className="font-semibold">Traffic sources</figcaption>
          <p className="mt-4 text-2xl font-semibold">
            {period === 'Monthly' ? '231,856' : '28,982'}
            <span className="ml-3 text-xs font-medium text-default-600">
              Sessions
            </span>
          </p>
          <svg
            aria-label={`${period} sample traffic: organic search increases over the period; paid traffic varies. Illustrative data.`}
            className="mt-8 h-44 w-full text-primary"
            preserveAspectRatio="none"
            role="img"
            viewBox="0 0 600 180"
          >
            <path
              d="M0 30h600M0 80h600M0 130h600M0 179h600"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.15"
            />
            <path
              d={
                period === 'Monthly'
                  ? 'M0 170 50 70 100 120 150 80 200 70 250 120 300 45 350 45 400 30 450 50 500 10 550 65 600 45'
                  : 'M0 170 100 120 200 140 300 70 400 90 500 30 600 15'
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M0 178 50 110 100 95 150 80 200 120 250 115 300 90 350 110 400 145 450 100 500 65 550 120 600 85"
              fill="none"
              stroke="currentColor"
              strokeDasharray="6 5"
              strokeOpacity="0.65"
              strokeWidth="3"
            />
          </svg>
          <p className="mt-3 text-xs text-default-600">
            Solid: organic search · Dashed: paid ads
          </p>
          <p className="mt-5 text-xs text-default-600">
            Illustrative traffic for the selected period
          </p>
        </figure>
      </div>
      <ProjectList />
    </div>
  );
  return (
    <div className="relative">
      <div className="relative z-10 mb-4 flex justify-end sm:absolute sm:top-0 sm:right-0 sm:mb-0">
        <Menu
          items={['Monthly', 'Weekly'].map((option) => {
            return { key: option, label: option };
          })}
          onAction={(key) => {
            setPeriod(String(key));
          }}
          placement="bottom-end"
          portalContainer={portalContainer}
          triggerButtonProps={{
            'aria-label': `Period: ${period}`,
            disableRipple: true,
            variant: 'bordered',
          }}
        >
          {period}
        </Menu>
      </div>
      <Tabs
        ariaLabel="Metric view"
        className={{ panel: 'px-0 pt-6 pb-0' }}
        fullWidth={false}
        onSelectionChange={(key) => {
          setView(String(key));
        }}
        radius="full"
        selectedKey={view}
        tabs={['Overview', 'Sales', 'Expenses'].map((label) => {
          return { content: body, key: label, label };
        })}
      />
    </div>
  );
};

const ExampleApp = ({
  initialPage = '/',
  initialTheme = 'light',
  login = false,
}: {
  initialPage?: string;
  login?: boolean;
  initialTheme?: 'light' | 'dark';
}) => {
  const [theme, setTheme] = useState(initialTheme);
  // overlays render inside the themed wrapper so they follow the demo's theme
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement>();
  const [path, setPath] = useState(initialPage);
  const [signedIn, setSignedIn] = useState(!login);
  if (!signedIn) {
    return (
      <div className={`${theme} bg-background text-foreground`}>
        <Login
          appName="Atelier"
          description="This is a demo, so any email address and password will let you in."
          variant="split"
        >
          <LoginForm
            onSignIn={() => {
              setSignedIn(true);
            }}
          />
        </Login>
      </div>
    );
  }
  const page = navigation
    .flatMap((section) => {
      return section.items;
    })
    .find((item) => {
      return item.to === path;
    });
  return (
    <div
      ref={(element) => {
        setPortalContainer(element ?? undefined);
      }}
      className={`${theme} bg-background text-foreground`}
    >
      <Frame
        appName="Atelier"
        authState={{
          status: 'authenticated',
          user: {
            email: 'ada@atelier.example',
            id: 'ada',
            name: 'Ada Lovelace',
          },
        }}
        className={{ base: 'min-h-screen rounded-none border-0' }}
        currentPath={path}
        navigation={navigation}
        onNavigate={setPath}
        onSignOut={() => {
          setSignedIn(false);
        }}
        onThemeChange={setTheme}
        portalContainer={portalContainer}
        resourceId={path}
        resources={[
          {
            id: path,
            renderer: () => {
              if (path === '/analytics') {
                return <AnalyticsOverview portalContainer={portalContainer} />;
              }
              if (path === '/') {
                return <Overview />;
              }
              if (path === '/projects') {
                return <ProjectList />;
              }
              if (path === '/activity') {
                return (
                  <div className="space-y-4 rounded-xl border border-default-200 bg-content1 p-6">
                    <h2 className="font-semibold">Latest updates</h2>
                    <p className="text-sm text-default-600">
                      Ada moved Customer portal to review.
                    </p>
                    <p className="text-sm text-default-600">
                      The design team updated Brand guidelines.
                    </p>
                  </div>
                );
              }
              if (path === '/team') {
                return (
                  <div className="rounded-xl border border-default-200 bg-content1 p-6">
                    <h2 className="font-semibold">Your team</h2>
                    <p className="mt-2 text-sm text-default-600">
                      Ada Lovelace · Workspace administrator
                    </p>
                  </div>
                );
              }
              return (
                <div className="rounded-xl border border-default-200 bg-content1 p-6">
                  <h2 className="font-semibold">Workspace settings</h2>
                  <p className="mt-2 text-sm text-default-600">
                    Atelier / Demo workspace
                  </p>
                  <Button
                    className="mt-5"
                    onClick={() => {
                      setSignedIn(false);
                    }}
                    variant="bordered"
                  >
                    Sign out
                  </Button>
                </div>
              );
            },
            title: page?.label ?? 'Overview',
          },
        ]}
        slots={{
          headerContent: path === '/analytics' ? 'Moin, Ada' : undefined,
        }}
        theme={theme}
        topBarActions={
          <span className="rounded-full bg-default-100 px-3 py-1 text-xs text-default-600">
            Demo workspace
          </span>
        }
      />
    </div>
  );
};

const meta: Meta<typeof ExampleApp> = {
  title: 'atelier/Demo App',
  component: ExampleApp,
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof ExampleApp>;
export const Dashboard: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Collapse sidebar' });
    await userEvent.click(toggle);
    await expect(
      canvas.getByRole('button', { name: 'Expand sidebar' }),
    ).toHaveAttribute('aria-expanded', 'false');
    await expect(
      canvas.getByRole('complementary', { exact: true, name: 'Sidebar' }),
    ).toHaveClass('w-20');
    await userEvent.click(
      canvas.getByRole('button', { exact: true, name: 'Projects' }),
    );
    await expect(
      canvas.getByRole('heading', { exact: true, name: 'Projects' }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Expand sidebar' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { exact: true, name: 'Overview' }),
    );
  },
};
export const ProjectWorkspace: Story = {
  args: { initialPage: '/projects' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByPlaceholderText('Search projects…');
    await userEvent.type(search, 'Customer');
    await expect(canvas.getByText('Customer portal')).toBeVisible();
    await expect(canvas.queryByText('Website refresh')).not.toBeInTheDocument();
    await userEvent.clear(search);
    await expect(canvas.getByText('Website refresh')).toBeVisible();
  },
};
export const LoginFlow: Story = {
  args: { login: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Email'), 'ada@example.com');
    await userEvent.type(canvas.getByLabelText('Password'), 'demo-password');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(
      canvas.getByRole('heading', { exact: true, name: 'Overview' }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'User menu' }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole('menuitem', {
        name: 'Sign out',
      }),
    );
    await expect(
      canvas.getByRole('heading', { name: 'Welcome back' }),
    ).toBeVisible();
  },
};

export const AnalyticsDashboard: Story = {
  args: { initialPage: '/analytics' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Period: Monthly' }),
    );
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Weekly' }),
    );
    await expect(canvas.getByText('$3,138', { exact: true })).toBeVisible();
    // the closing menu keeps the page inert until it has left the DOM
    await waitFor(() => {
      expect(body.queryByRole('menu')).not.toBeInTheDocument();
    });
    await userEvent.click(canvas.getByRole('tab', { name: 'Expenses' }));
    await expect(canvas.getByRole('tab', { name: 'Expenses' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(canvas.getByText('Expense performance')).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Overview' }));
    await userEvent.click(
      canvas.getByRole('button', { name: 'Period: Weekly' }),
    );
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Monthly' }),
    );
    await waitFor(() => {
      expect(body.queryByRole('menu')).not.toBeInTheDocument();
    });
  },
};

export const DarkDashboard: Story = {
  args: { initialPage: '/analytics', initialTheme: 'dark' },
};
