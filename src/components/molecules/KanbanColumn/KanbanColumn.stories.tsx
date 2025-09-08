import type { Meta, StoryObj } from "@storybook/react-vite";
import { KanbanColumn } from "./KanbanColumn";
import type { TaskCardProps } from "@/molecules/TaskCard";

// Mock tasks data para las stories - CORREGIDO
const mockTasks: TaskCardProps[] = [
  {
    id: "task-1",
    title: "Build UI for onboarding flow",
    description:
      "Create the user interface components for the new user onboarding experience",
    subtasks: [
      { id: "sub-1", title: "Create welcome screen", isCompleted: true },
      { id: "sub-2", title: "Build step indicators", isCompleted: true },
      { id: "sub-3", title: "Add form validation", isCompleted: false },
      { id: "sub-4", title: "Implement navigation", isCompleted: false },
      { id: "sub-5", title: "Add animations", isCompleted: false },
      { id: "sub-6", title: "Testing and polish", isCompleted: false },
    ],
    status: "todo",
  },
  {
    id: "task-2",
    title: "Design settings and search pages",
    description: "Design the user settings interface and search functionality",
    subtasks: [
      { id: "sub-7", title: "Settings wireframes", isCompleted: true },
      { id: "sub-8", title: "Search UI mockups", isCompleted: false },
      { id: "sub-9", title: "User testing", isCompleted: false },
    ],
    status: "todo",
  },
  {
    id: "task-3",
    title: "Add account management endpoints",
    description: "Backend API development for user account management",
    subtasks: [
      { id: "sub-10", title: "User authentication", isCompleted: true },
      { id: "sub-11", title: "Profile management", isCompleted: true },
      { id: "sub-12", title: "Password reset flow", isCompleted: false },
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
- ✅ Drag & Drop support con @dnd-kit
- ✅ Manejo de estados vacíos
- ✅ Color customizable por columna

## Usage
\`\`\`tsx
<KanbanColumn 
  id="column-1"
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
    id: {
      control: "text",
      description: "ID único para drag & drop (requerido)",
    },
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
    id: "column-default",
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
            id="column-todo"
            title="TODO"
            color="#49C4E5"
            tasks={mockTasks.filter((task) => task.status === "todo")}
          />
          <KanbanColumn
            id="column-doing"
            title="DOING"
            color="#8471F2"
            tasks={mockTasks.filter((task) => task.status === "doing")}
          />
          <KanbanColumn
            id="column-done"
            title="DONE"
            color="#67E2AE"
            tasks={[]}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Diferentes volúmenes
        </h3>
        <div className="flex overflow-x-auto gap-6 pb-4">
          <KanbanColumn
            id="column-empty"
            title="Empty Column"
            color="#EA5555"
            tasks={[]}
          />
          <KanbanColumn
            id="column-single"
            title="Single Task"
            color="#FF9D43"
            tasks={[mockTasks[0]]}
          />
          <KanbanColumn
            id="column-many"
            title="Many Tasks"
            color="#635FC7"
            tasks={mockTasks}
          />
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
    id: "column-playground",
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
    id: "column-backlog",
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
    id: "column-high-volume",
    title: "TODO",
    color: "#49C4E5",
    tasks: [
      ...mockTasks,
      {
        id: "task-4", // ✅ CORREGIDO: Agregado ID
        title: "Research competitor pricing",
        description: "Analyze pricing strategies of main competitors",
        subtasks: [
          {
            id: "sub-13",
            title: "Identify key competitors",
            isCompleted: true,
          },
          { id: "sub-14", title: "Gather pricing data", isCompleted: false },
          {
            id: "sub-15",
            title: "Create comparison table",
            isCompleted: false,
          },
        ],
        status: "todo",
      },
      {
        id: "task-5", // ✅ CORREGIDO: Agregado ID
        title: "Create wireframe prototypes",
        description: "Low-fidelity wireframes for new features",
        subtasks: [
          { id: "sub-16", title: "User flow mapping", isCompleted: false },
          { id: "sub-17", title: "Wireframe creation", isCompleted: false },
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
          id="column-ready"
          title="READY FOR DEV"
          color="#3B82F6"
          tasks={[mockTasks[0]]}
        />
        <KanbanColumn
          id="column-dev"
          title="IN DEVELOPMENT"
          color="#F59E0B"
          tasks={[mockTasks[1], mockTasks[2]]}
        />
        <KanbanColumn
          id="column-review"
          title="CODE REVIEW"
          color="#8B5CF6"
          tasks={[]}
        />
        <KanbanColumn
          id="column-qa"
          title="QA TESTING"
          color="#EF4444"
          tasks={[]}
        />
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
