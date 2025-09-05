import type { Meta, StoryObj } from "@storybook/react-vite";
import { TaskCard } from "./TaskCard";
import type { SubtaskData } from "./TaskCard";

const meta: Meta<typeof TaskCard> = {
  title: "Design System/Molecules/TaskCard",
  component: TaskCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TaskCard

## What it does
Displays a task card with title, optional description, and subtask progress indicator. Core component for Kanban boards and task lists.

## When to use
- In Kanban boards to represent individual tasks
- Task lists where progress visibility is important
- Any interface requiring task representation with subtask tracking
- When you need clickable task items for editing or viewing details

## Key Features
- ✅ Title and optional description display
- ✅ Subtask completion progress indicator
- ✅ Interactive states with proper accessibility
- ✅ Consistent design system integration
- ✅ Keyboard navigation support

## Usage
\`\`\`tsx
<TaskCard 
  title="Design card component" 
  description="Create the design for task card component"
  subtasks={[
    { id: '1', title: 'Wireframe', isCompleted: true },
    { id: '2', title: 'UI Design', isCompleted: false },
  ]}
  status="doing"
  onClick={() => openTaskModal()}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: { type: "select" },
      options: ["todo", "doing", "done"],
      description: "Task status for visual categorization",
    },
    onClick: { table: { disable: true } },
    className: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleSubtasks: SubtaskData[] = [
  { id: "1", title: "Research existing solutions", isCompleted: true },
  { id: "2", title: "Create wireframes", isCompleted: true },
  { id: "3", title: "Implement component", isCompleted: false },
  { id: "4", title: "Write unit tests", isCompleted: false },
];

// ============================================================================
// 🎯 CORE STORIES (Obligatorias)
// ============================================================================

export const Default: Story = {
  args: {
    title: "Design system audit",
    description:
      "Review and document all existing components for consistency and gaps",
    subtasks: sampleSubtasks,
    status: "todo",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default task card showing title, description, and subtask progress. Most common use case for Kanban boards.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-xs">
      <div className="space-y-3">
        <h3 className="text-sm font-bold tracking-wide text-gray-600 uppercase">
          Task States
        </h3>

        <TaskCard
          title="Plan sprint goals"
          description="Define objectives and scope for the upcoming sprint"
          subtasks={[
            { id: "1", title: "Review backlog", isCompleted: false },
            { id: "2", title: "Set priorities", isCompleted: false },
          ]}
          status="todo"
        />

        <TaskCard
          title="Implement user authentication"
          description="Add login and registration functionality with proper validation"
          subtasks={[
            { id: "1", title: "Design login form", isCompleted: true },
            { id: "2", title: "Backend integration", isCompleted: false },
          ]}
          status="doing"
        />

        <TaskCard
          title="Set up development environment"
          description="Configure all necessary tools and dependencies for the project"
          subtasks={[
            { id: "1", title: "Install Node.js", isCompleted: true },
            { id: "2", title: "Configure ESLint", isCompleted: true },
          ]}
          status="done"
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold tracking-wide text-gray-600 uppercase">
          Content Variations
        </h3>

        <TaskCard
          title="Quick bug fix"
          subtasks={[{ id: "1", title: "Reproduce issue", isCompleted: true }]}
          status="doing"
        />

        <TaskCard
          title="Complex feature with very long title that might wrap to multiple lines"
          description="This is an example of how the card handles longer content and text wrapping scenarios"
          subtasks={[
            { id: "1", title: "Research phase", isCompleted: true },
            { id: "2", title: "Design phase", isCompleted: true },
            { id: "3", title: "Development phase", isCompleted: false },
            { id: "4", title: "Testing phase", isCompleted: false },
            { id: "5", title: "Deployment phase", isCompleted: false },
          ]}
          status="todo"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete overview of TaskCard variants showing different states, content lengths, and subtask scenarios.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    title: "Experiment with task cards",
    description: "Try different configurations using the controls below",
    subtasks: [
      { id: "1", title: "First subtask", isCompleted: true },
      { id: "2", title: "Second subtask", isCompleted: false },
    ],
    status: "doing",
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experiment with different props and configurations using the controls below.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const KanbanBoardContext: Story = {
  render: () => (
    <div className="flex overflow-x-auto gap-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex-shrink-0 w-80">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold tracking-wide text-gray-600 uppercase">
            Todo
          </h3>
          <span className="px-2 py-1 text-xs text-gray-700 bg-gray-200 rounded-full">
            2
          </span>
        </div>
        <div className="space-y-3">
          <TaskCard
            title="Research competitor analysis"
            description="Analyze top 5 competitors' features and user experience patterns"
            subtasks={[
              { id: "1", title: "Identify competitors", isCompleted: false },
              { id: "2", title: "Feature comparison", isCompleted: false },
              { id: "3", title: "UX analysis", isCompleted: false },
            ]}
            status="todo"
          />
          <TaskCard
            title="Define project requirements"
            subtasks={[
              { id: "1", title: "Stakeholder interviews", isCompleted: false },
              { id: "2", title: "Technical specs", isCompleted: false },
            ]}
            status="todo"
          />
        </div>
      </div>

      <div className="flex-shrink-0 w-80">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold tracking-wide text-purple-600 uppercase">
            In Progress
          </h3>
          <span className="px-2 py-1 text-xs text-purple-700 bg-purple-100 rounded-full">
            1
          </span>
        </div>
        <div className="space-y-3">
          <TaskCard
            title="Build design system components"
            description="Create reusable components following design system guidelines"
            subtasks={[
              { id: "1", title: "Button component", isCompleted: true },
              { id: "2", title: "Input component", isCompleted: true },
              { id: "3", title: "Modal component", isCompleted: false },
            ]}
            status="doing"
          />
        </div>
      </div>

      <div className="flex-shrink-0 w-80">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold tracking-wide text-green-600 uppercase">
            Done
          </h3>
          <span className="px-2 py-1 text-xs text-green-700 bg-green-100 rounded-full">
            1
          </span>
        </div>
        <div className="space-y-3">
          <TaskCard
            title="Set up project infrastructure"
            description="Initialize repository and configure development tools"
            subtasks={[
              { id: "1", title: "Create Git repository", isCompleted: true },
              { id: "2", title: "Configure CI/CD pipeline", isCompleted: true },
              { id: "3", title: "Set up Storybook", isCompleted: true },
            ]}
            status="done"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Real Kanban board example showing TaskCards in their natural habitat with proper column organization and visual hierarchy.",
      },
    },
  },
};

export const TaskListContext: Story = {
  render: () => (
    <div className="p-6 max-w-md bg-white rounded-lg border shadow-sm">
      <div className="mb-6">
        <h2 className="mb-2 text-xl font-bold text-gray-900">
          Platform Launch Project
        </h2>
        <p className="text-sm text-gray-600">
          Track progress on all launch-related tasks
        </p>
      </div>

      <div className="space-y-3">
        <TaskCard
          title="Marketing campaign setup"
          description="Prepare all marketing materials and campaign assets"
          subtasks={[
            { id: "1", title: "Design landing page", isCompleted: true },
            { id: "2", title: "Write copy", isCompleted: true },
            { id: "3", title: "Set up analytics", isCompleted: false },
          ]}
          status="doing"
        />

        <TaskCard
          title="Technical infrastructure"
          description="Ensure platform can handle launch traffic"
          subtasks={[
            { id: "1", title: "Load testing", isCompleted: false },
            { id: "2", title: "Monitoring setup", isCompleted: false },
            { id: "3", title: "Backup procedures", isCompleted: false },
          ]}
          status="todo"
        />

        <TaskCard
          title="Legal compliance review"
          subtasks={[
            { id: "1", title: "Privacy policy", isCompleted: true },
            { id: "2", title: "Terms of service", isCompleted: true },
          ]}
          status="done"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "TaskCards in a project overview context, showing how they work in a structured task list with project hierarchy.",
      },
    },
  },
};
