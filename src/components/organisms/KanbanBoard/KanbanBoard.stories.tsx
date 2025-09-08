import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { KanbanBoard } from "./KanbanBoard";
import { TaskStatus } from "@/molecules/TaskCard";

// Mock data para las columnas
const mockColumns = [
  {
    title: "TODO",
    color: "#49C4E5",
    tasks: [
      {
        title: "Build UI for onboarding flow",
        description:
          "Create the user interface components for the new user onboarding experience",
        subtasks: [
          { id: "1", title: "Create welcome screen", isCompleted: true },
          { id: "2", title: "Build step indicators", isCompleted: true },
          { id: "3", title: "Add form validation", isCompleted: false },
          { id: "4", title: "Implement navigation", isCompleted: false },
        ],
        status: "todo" as TaskStatus,
      },
      {
        title: "Design settings and search pages",
        description:
          "Design the user settings interface and search functionality",
        subtasks: [
          { id: "5", title: "Settings wireframes", isCompleted: true },
          { id: "6", title: "Search UI mockups", isCompleted: false },
        ],
        status: "todo" as TaskStatus,
      },
    ],
  },
  {
    title: "DOING",
    color: "#8471F2",
    tasks: [
      {
        title: "Add account management endpoints",
        description: "Backend API development for user account management",
        subtasks: [
          { id: "7", title: "User authentication", isCompleted: true },
          { id: "8", title: "Profile management", isCompleted: true },
          { id: "9", title: "Password reset flow", isCompleted: false },
        ],
        status: "doing" as TaskStatus,
      },
    ],
  },
  {
    title: "DONE",
    color: "#67E2AE",
    tasks: [
      {
        title: "Project setup",
        description: "Initialize repository and set up development environment",
        subtasks: [
          { id: "10", title: "Create repository", isCompleted: true },
          { id: "11", title: "Set up CI/CD", isCompleted: true },
          { id: "12", title: "Configure linting", isCompleted: true },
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
Componente principal que organiza múltiples columnas KanbanColumn en un layout horizontal con scroll, permitiendo visualizar y gestionar un tablero Kanban completo.

## When to use
- Como contenedor principal de un tablero Kanban
- Cuando necesites mostrar múltiples columnas de tareas
- Para implementar workflows visuales con estados
- En interfaces de gestión de proyectos y tareas

## Key Features
- ✅ Layout horizontal con scroll para múltiples columnas
- ✅ Funcionalidad para añadir nuevas columnas
- ✅ Diseño responsive
- ✅ Manejo de estados vacíos y con contenido
- ✅ Integración perfecta con KanbanColumn

## Usage
\`\`\`tsx
<KanbanBoard 
  columns={[
    { title: "TODO", color: "#49C4E5", tasks: [...] },
    { title: "DOING", color: "#8471F2", tasks: [...] },
    { title: "DONE", color: "#67E2AE", tasks: [...] }
  ]}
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
      description: "Array de columnas a mostrar en el tablero",
    },
    onAddColumn: {
      action: "addColumn",
      description: "Función llamada al hacer clic en 'Add New Column'",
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

/**
 * Historia básica que muestra un tablero Kanban con columnas y tareas.
 */
export const Default: Story = {
  args: {
    columns: mockColumns,
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tablero Kanban con tres columnas: TODO, DOING y DONE, cada una con sus respectivas tareas.",
      },
    },
  },
};

/**
 * Historia que muestra un tablero Kanban sin la funcionalidad de añadir columnas.
 */
export const WithoutAddColumn: Story = {
  args: {
    columns: mockColumns,
    onAddColumn: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: "Tablero Kanban sin la funcionalidad de añadir nuevas columnas.",
      },
    },
  },
};

/**
 * Historia que muestra un tablero Kanban vacío, solo con la opción de añadir columnas.
 */
export const EmptyBoard: Story = {
  args: {
    columns: [],
    onAddColumn: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tablero Kanban vacío, mostrando solo la opción de añadir nuevas columnas.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

/**
 * Historia que muestra un tablero Kanban con un flujo de trabajo personalizado.
 */
export const CustomWorkflow: Story = {
  render: () => (
    <div className="p-6">
      <h2 className="mb-6 text-xl font-bold">Development Pipeline</h2>
      <KanbanBoard
        columns={[
          {
            title: "BACKLOG",
            color: "#E2E2E2",
            tasks: [
              {
                title: "Research competitor products",
                description: "Analyze similar products in the market",
                subtasks: [
                  {
                    id: "1",
                    title: "Identify key competitors",
                    isCompleted: true,
                  },
                  { id: "2", title: "Feature comparison", isCompleted: false },
                ],
                status: "todo" as TaskStatus,
              },
            ],
          },
          {
            title: "READY FOR DEV",
            color: "#3B82F6",
            tasks: [
              {
                title: "Create wireframe prototypes",
                description: "Low-fidelity wireframes for new features",
                subtasks: [
                  { id: "3", title: "User flow mapping", isCompleted: true },
                  { id: "4", title: "Wireframe creation", isCompleted: true },
                ],
                status: "todo" as TaskStatus,
              },
            ],
          },
          {
            title: "IN DEVELOPMENT",
            color: "#F59E0B",
            tasks: [
              {
                title: "Implement authentication",
                description: "Create login and registration functionality",
                subtasks: [
                  { id: "5", title: "Backend API", isCompleted: true },
                  { id: "6", title: "Frontend forms", isCompleted: false },
                ],
                status: "doing" as TaskStatus,
              },
            ],
          },
          {
            title: "CODE REVIEW",
            color: "#8B5CF6",
            tasks: [],
          },
          {
            title: "QA TESTING",
            color: "#EF4444",
            tasks: [],
          },
          {
            title: "READY TO DEPLOY",
            color: "#10B981",
            tasks: [],
          },
        ]}
        onAddColumn={fn()}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Ejemplo de un flujo de trabajo de desarrollo con múltiples columnas personalizadas.",
      },
    },
  },
};

/**
 * Historia que muestra un tablero Kanban con diseño responsive.
 */
export const ResponsiveDesign: Story = {
  render: () => (
    <div className="p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Responsive Kanban Board</h2>
        <p className="text-sm text-gray-600">
          Ajusta el tamaño de la ventana para ver el comportamiento responsive
        </p>
      </div>
      <div className="p-4 bg-gray-100 rounded-lg">
        <KanbanBoard
          columns={[
            {
              title: "TODO",
              color: "#49C4E5",
              tasks: [
                {
                  title: "Research competitor products",
                  subtasks: [
                    {
                      id: "1",
                      title: "Identify key competitors",
                      isCompleted: true,
                    },
                    {
                      id: "2",
                      title: "Feature comparison",
                      isCompleted: false,
                    },
                  ],
                  status: "todo" as TaskStatus,
                },
              ],
            },
            {
              title: "DOING",
              color: "#8471F2",
              tasks: [
                {
                  title: "Create wireframe prototypes",
                  subtasks: [
                    { id: "3", title: "User flow mapping", isCompleted: true },
                    {
                      id: "4",
                      title: "Wireframe creation",
                      isCompleted: false,
                    },
                  ],
                  status: "doing" as TaskStatus,
                },
              ],
            },
            {
              title: "DONE",
              color: "#67E2AE",
              tasks: [
                {
                  title: "Project setup",
                  subtasks: [
                    { id: "5", title: "Create repository", isCompleted: true },
                    { id: "6", title: "Configure CI/CD", isCompleted: true },
                  ],
                  status: "done" as TaskStatus,
                },
              ],
            },
          ]}
          onAddColumn={fn()}
          className="max-w-full"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Demostración del comportamiento responsive del tablero Kanban.",
      },
    },
  },
};

/**
 * Historia que muestra la funcionalidad de añadir una nueva columna.
 */
export const AddColumnFunctionality: Story = {
  render: () => {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold">Add Column Functionality</h2>
          <p className="text-sm text-gray-600">
            Haz hover sobre el tablero y haz clic en "+ Add New Column"
          </p>
        </div>
        <KanbanBoard
          columns={[
            {
              title: "TODO",
              color: "#49C4E5",
              tasks: [
                {
                  title: "Research competitor products",
                  subtasks: [
                    {
                      id: "1",
                      title: "Identify key competitors",
                      isCompleted: true,
                    },
                    {
                      id: "2",
                      title: "Feature comparison",
                      isCompleted: false,
                    },
                  ],
                  status: "todo" as TaskStatus,
                },
              ],
            },
          ]}
          onAddColumn={() =>
            alert(
              "Add Column clicked! Aquí implementarías la lógica para añadir una nueva columna."
            )
          }
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demostración de la funcionalidad para añadir una nueva columna al tablero.",
      },
    },
  },
};
