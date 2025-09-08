import type { Meta, StoryObj } from "@storybook/react-vite";
import { KanbanColumn } from "./KanbanColumn";
import type { TaskCardProps } from "@/molecules/TaskCard";

// Mock tasks data para las stories
const mockTasks: TaskCardProps[] = [
  {
    title: "Build UI for onboarding flow",
    description:
      "Create the user interface components for the new user onboarding experience",
    subtasks: [
      { id: "1", title: "Create welcome screen", isCompleted: true },
      { id: "2", title: "Build step indicators", isCompleted: true },
      { id: "3", title: "Add form validation", isCompleted: false },
      { id: "4", title: "Implement navigation", isCompleted: false },
      { id: "5", title: "Add animations", isCompleted: false },
      { id: "6", title: "Testing and polish", isCompleted: false },
    ],
    status: "todo",
  },
  {
    title: "Design settings and search pages",
    description: "Design the user settings interface and search functionality",
    subtasks: [
      { id: "7", title: "Settings wireframes", isCompleted: true },
      { id: "8", title: "Search UI mockups", isCompleted: false },
      { id: "9", title: "User testing", isCompleted: false },
    ],
    status: "todo",
  },
  {
    title: "Add account management endpoints",
    description: "Backend API development for user account management",
    subtasks: [
      { id: "10", title: "User authentication", isCompleted: true },
      { id: "11", title: "Profile management", isCompleted: true },
      { id: "12", title: "Password reset flow", isCompleted: false },
    ],
    status: "doing",
  },
];

const meta: Meta<typeof KanbanColumn> = {
  title: "Design System/Molecules/KanbanColumn",
  component: KanbanColumn,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# KanbanColumn

## What it does
Columna individual de un kanban board que contiene un header con badge y una lista de TaskCards.

## When to use
- Agrupación de tasks por estado o categoría
- Workflows y procesos visuales
- Cualquier lista categorizada con contadores

## Key Features
- ✅ Header automático con contador
- ✅ Layout responsivo para TaskCards
- ✅ Manejo de estados vacíos
- ✅ Color customizable por columna

## Usage
\`\`\`tsx
<KanbanColumn 
  title="TODO" 
  color="#49C4E5"
  tasks={taskArray}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título de la columna",
    },
    color: {
      control: "color",
      description: "Color del indicador en el badge",
    },
    tasks: {
      control: false,
      description: "Array de TaskCard props",
    },
    className: {
      table: { disable: true },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 CORE STORIES (Obligatorias)
// ============================================================================

export const Default: Story = {
  args: {
    title: "TODO",
    color: "#49C4E5",
    tasks: mockTasks.slice(0, 2), // Solo 2 tasks para el caso default
  },
  parameters: {
    docs: {
      description: {
        story: "Columna estándar con algunas tasks, ideal para columnas TODO.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Estados típicos de kanban
        </h3>
        <div className="flex overflow-x-auto gap-6 pb-4">
          <KanbanColumn
            title="TODO"
            color="#49C4E5"
            tasks={mockTasks.filter((task) => task.status === "todo")}
          />
          <KanbanColumn
            title="DOING"
            color="#8471F2"
            tasks={mockTasks.filter((task) => task.status === "doing")}
          />
          <KanbanColumn title="DONE" color="#67E2AE" tasks={[]} />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Diferentes volúmenes
        </h3>
        <div className="flex overflow-x-auto gap-6 pb-4">
          <KanbanColumn title="Empty Column" color="#EA5555" tasks={[]} />
          <KanbanColumn
            title="Single Task"
            color="#FF9D43"
            tasks={[mockTasks[0]]}
          />
          <KanbanColumn title="Many Tasks" color="#635FC7" tasks={mockTasks} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Todas las variaciones organizadas por estado y volumen de contenido.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    title: "IN REVIEW",
    color: "#FF9D43",
    tasks: mockTasks.slice(0, 1),
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experimenta con diferentes títulos y colores usando los controles de abajo.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const EmptyColumn: Story = {
  args: {
    title: "BACKLOG",
    color: "#94A3B8",
    tasks: [],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Columna vacía mostrando solo el header. Útil para nuevas columnas o estados sin tasks.",
      },
    },
  },
};

export const HighVolumeColumn: Story = {
  args: {
    title: "TODO",
    color: "#49C4E5",
    tasks: [
      ...mockTasks,
      {
        title: "Research competitor pricing",
        description: "Analyze pricing strategies of main competitors",
        subtasks: [
          { id: "13", title: "Identify key competitors", isCompleted: true },
          { id: "14", title: "Gather pricing data", isCompleted: false },
          { id: "15", title: "Create comparison table", isCompleted: false },
        ],
        status: "todo",
      },
      {
        title: "Create wireframe prototypes",
        description: "Low-fidelity wireframes for new features",
        subtasks: [
          { id: "16", title: "User flow mapping", isCompleted: false },
          { id: "17", title: "Wireframe creation", isCompleted: false },
        ],
        status: "todo",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Columna con muchas tasks para testear el comportamiento con contenido extenso.",
      },
    },
  },
};

export const CustomWorkflow: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-600">
        Workflow de desarrollo personalizado
      </h3>
      <div className="flex overflow-x-auto gap-6 pb-4">
        <KanbanColumn
          title="READY FOR DEV"
          color="#3B82F6"
          tasks={[mockTasks[0]]}
        />
        <KanbanColumn
          title="IN DEVELOPMENT"
          color="#F59E0B"
          tasks={[mockTasks[1], mockTasks[2]]}
        />
        <KanbanColumn title="CODE REVIEW" color="#8B5CF6" tasks={[]} />
        <KanbanColumn title="QA TESTING" color="#EF4444" tasks={[]} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Ejemplo de workflow de desarrollo con múltiples columnas y estados personalizados.",
      },
    },
  },
};
