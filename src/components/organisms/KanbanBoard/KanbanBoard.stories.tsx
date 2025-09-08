import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { KanbanBoard } from "./KanbanBoard";
import { TaskStatus } from "@/molecules/TaskCard";
import { useState } from "react";

// Mock data CORREGIDO para las columnas
const mockColumns = [
  {
    id: "column-todo",
    title: "TODO",
    color: "#49C4E5",
    tasks: [
      {
        id: "task-1", // ✅ CORREGIDO: ID único
        title: "Build UI for onboarding flow",
        description:
          "Create the user interface components for the new user onboarding experience",
        subtasks: [
          { id: "sub-1", title: "Create welcome screen", isCompleted: true },
          { id: "sub-2", title: "Build step indicators", isCompleted: true },
          { id: "sub-3", title: "Add form validation", isCompleted: false },
          { id: "sub-4", title: "Implement navigation", isCompleted: false },
        ],
        status: "todo" as TaskStatus,
      },
      {
        id: "task-2", // ✅ CORREGIDO: ID único
        title: "Design settings and search pages",
        description:
          "Design the user settings interface and search functionality",
        subtasks: [
          { id: "sub-5", title: "Settings wireframes", isCompleted: true },
          { id: "sub-6", title: "Search UI mockups", isCompleted: false },
        ],
        status: "todo" as TaskStatus,
      },
    ],
  },
  {
    id: "column-doing",
    title: "DOING",
    color: "#8471F2",
    tasks: [
      {
        id: "task-3", // ✅ CORREGIDO: Agregado ID único
        title: "Add account management endpoints",
        description: "Backend API development for user account management",
        subtasks: [
          { id: "sub-7", title: "User authentication", isCompleted: true },
          { id: "sub-8", title: "Profile management", isCompleted: true },
          { id: "sub-9", title: "Password reset flow", isCompleted: false },
        ],
        status: "doing" as TaskStatus,
      },
    ],
  },
  {
    id: "column-done",
    title: "DONE",
    color: "#67E2AE",
    tasks: [
      {
        id: "task-4", // ✅ CORREGIDO: Agregado ID único
        title: "Project setup",
        description: "Initialize repository and set up development environment",
        subtasks: [
          { id: "sub-10", title: "Create repository", isCompleted: true },
          { id: "sub-11", title: "Set up CI/CD", isCompleted: true },
          { id: "sub-12", title: "Configure linting", isCompleted: true },
        ],
        status: "done" as TaskStatus,
      },
    ],
  },
];

const meta: Meta<typeof KanbanBoard> = {
  title: "Design System/Organisms/KanbanBoard",
  component: KanbanBoard,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# KanbanBoard

## What it does
Tablero Kanban completo con drag & drop que gestiona múltiples columnas y tasks con estado interno.

## When to use
- Como contenedor principal de un tablero Kanban
- Para implementar workflows visuales con drag & drop
- En interfaces de gestión de proyectos y tareas
- Cuando necesites funcionalidad completa de kanban board

## Key Features
- ✅ **Drag & Drop** completo entre columnas con @dnd-kit
- ✅ **Estado interno** sincronizado con props externas
- ✅ **Callback onTaskMove** para sincronizar cambios externos
- ✅ Layout horizontal con scroll para múltiples columnas
- ✅ Funcionalidad para añadir nuevas columnas
- ✅ Overlay visual durante drag operations
- ✅ Mapeo automático de status basado en column ID

## Usage
\`\`\`tsx
<KanbanBoard 
  columns={[
    { 
      id: "todo-col", 
      title: "TODO", 
      color: "#49C4E5", 
      tasks: [...] 
    },
    { 
      id: "doing-col", 
      title: "DOING", 
      color: "#8471F2", 
      tasks: [...] 
    }
  ]}
  onTaskMove={(taskId, from, to) => console.log(\`Moved \${taskId}\`)}
  onAddColumn={() => handleAddColumn()}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    columns: {
      control: false,
      description:
        "Array de columnas con sus tasks. El componente mantiene estado interno.",
    },
    onTaskMove: {
      action: "taskMoved",
      description:
        "Callback ejecutado cuando una task se mueve entre columnas. Útil para sincronizar con estado externo o API.",
    },
    onAddColumn: {
      action: "addColumn",
      description: "Función llamada al hacer clic en '+ New Column'",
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
    columns: mockColumns,
    onTaskMove: fn(),
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tablero Kanban completo con drag & drop. Arrastra las tasks entre columnas para probar la funcionalidad.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Estados típicos del tablero
        </h3>

        {/* Tablero con contenido */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="mb-2 text-xs text-gray-500">
            Con contenido y add column
          </h4>
          <KanbanBoard
            columns={mockColumns}
            onTaskMove={fn()}
            onAddColumn={fn()}
          />
        </div>

        {/* Tablero sin add column */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="mb-2 text-xs text-gray-500">
            Sin funcionalidad de añadir columna
          </h4>
          <KanbanBoard
            columns={mockColumns}
            onTaskMove={fn()}
            // Sin onAddColumn
          />
        </div>

        {/* Tablero vacío */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="mb-2 text-xs text-gray-500">Tablero vacío</h4>
          <KanbanBoard columns={[]} onTaskMove={fn()} onAddColumn={fn()} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Todas las variaciones del tablero: con contenido, sin add column, y vacío.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    columns: [
      {
        id: "playground-todo",
        title: "BACKLOG",
        color: "#94A3B8",
        tasks: [mockColumns[0].tasks[0]], // Solo una task para experimentar
      },
      {
        id: "playground-doing",
        title: "IN PROGRESS",
        color: "#F59E0B",
        tasks: [],
      },
    ],
    onTaskMove: fn(),
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experimenta con el drag & drop y funcionalidades usando los controles de abajo.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const DevelopmentWorkflow: Story = {
  args: {
    columns: [
      {
        id: "backlog",
        title: "BACKLOG",
        color: "#94A3B8",
        tasks: [
          {
            id: "task-backlog-1",
            title: "Research competitor products",
            description: "Analyze similar products in the market",
            subtasks: [
              {
                id: "sub-b1",
                title: "Identify key competitors",
                isCompleted: true,
              },
              { id: "sub-b2", title: "Feature comparison", isCompleted: false },
            ],
            status: "todo" as TaskStatus,
          },
        ],
      },
      {
        id: "ready-for-dev",
        title: "READY FOR DEV",
        color: "#3B82F6",
        tasks: [
          {
            id: "task-ready-1",
            title: "Create wireframe prototypes",
            description: "Low-fidelity wireframes for new features",
            subtasks: [
              { id: "sub-r1", title: "User flow mapping", isCompleted: true },
              { id: "sub-r2", title: "Wireframe creation", isCompleted: true },
            ],
            status: "todo" as TaskStatus,
          },
        ],
      },
      {
        id: "in-development",
        title: "IN DEVELOPMENT",
        color: "#F59E0B",
        tasks: [
          {
            id: "task-dev-1",
            title: "Implement authentication",
            description: "Create login and registration functionality",
            subtasks: [
              { id: "sub-d1", title: "Backend API", isCompleted: true },
              { id: "sub-d2", title: "Frontend forms", isCompleted: false },
            ],
            status: "doing" as TaskStatus,
          },
        ],
      },
      {
        id: "code-review",
        title: "CODE REVIEW",
        color: "#8B5CF6",
        tasks: [],
      },
      {
        id: "qa-testing",
        title: "QA TESTING",
        color: "#EF4444",
        tasks: [],
      },
      {
        id: "ready-to-deploy",
        title: "READY TO DEPLOY",
        color: "#10B981",
        tasks: [],
      },
    ],
    onTaskMove: fn(),
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Workflow de desarrollo real con múltiples estados desde backlog hasta deployment.",
      },
    },
  },
};

export const FullyInteractive: Story = {
  render: () => {
    const [columns] = useState([
      {
        id: "todo",
        title: "TODO",
        color: "#49C4E5",
        tasks: [
          {
            id: "interactive-task-1",
            title: "Build UI for onboarding flow",
            description:
              "Create the user interface components for the new user onboarding experience",
            subtasks: [
              {
                id: "int-sub-1",
                title: "Create welcome screen",
                isCompleted: true,
              },
              {
                id: "int-sub-2",
                title: "Build step indicators",
                isCompleted: false,
              },
            ],
            status: "todo" as TaskStatus,
          },
          {
            id: "interactive-task-2",
            title: "Design settings pages",
            description: "Design the user settings interface",
            subtasks: [
              {
                id: "int-sub-3",
                title: "Settings wireframes",
                isCompleted: true,
              },
            ],
            status: "todo" as TaskStatus,
          },
        ],
      },
      {
        id: "doing",
        title: "DOING",
        color: "#8471F2",
        tasks: [
          {
            id: "interactive-task-3",
            title: "Add account management",
            description: "Backend API development for user account management",
            subtasks: [
              {
                id: "int-sub-4",
                title: "User authentication",
                isCompleted: true,
              },
            ],
            status: "doing" as TaskStatus,
          },
        ],
      },
      {
        id: "done",
        title: "DONE",
        color: "#67E2AE",
        tasks: [],
      },
    ]);

    const handleTaskMove = (
      taskId: string,
      fromColumn: string,
      toColumn: string
    ) => {
      console.log(
        `📋 Task "${taskId}" moved from "${fromColumn}" to "${toColumn}"`
      );

      // Aquí podrías hacer llamadas a API, actualizar estado global, etc.
      // El componente ya maneja el estado interno automáticamente
    };

    const handleAddColumn = () => {
      alert(
        "🆕 Add Column clicked! Aquí implementarías la lógica para añadir una nueva columna."
      );
    };

    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold">Interactive Kanban Board</h2>
          <p className="text-sm text-gray-600">
            ✨ Arrastra las tasks entre columnas y observa el console para ver
            los callbacks
          </p>
        </div>
        <KanbanBoard
          columns={columns}
          onTaskMove={handleTaskMove}
          onAddColumn={handleAddColumn}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Historia completamente interactiva que demuestra el drag & drop y callbacks. Abre la consola para ver los logs.",
      },
    },
  },
};

export const EmptyBoard: Story = {
  args: {
    columns: [],
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tablero vacío mostrando solo la opción de añadir nuevas columnas.",
      },
    },
  },
};
