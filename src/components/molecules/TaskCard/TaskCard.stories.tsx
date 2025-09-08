import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { TaskCard, type SubtaskData } from "./TaskCard";
import { DragDropProvider } from "@/context/";

// Mock data para subtasks
const mockSubtasks: SubtaskData[] = [
  { id: "sub-1", title: "Create welcome screen", isCompleted: true },
  { id: "sub-2", title: "Build step indicators", isCompleted: true },
  { id: "sub-3", title: "Add form validation", isCompleted: false },
  { id: "sub-4", title: "Implement navigation", isCompleted: false },
  { id: "sub-5", title: "Add animations", isCompleted: false },
  { id: "sub-6", title: "Testing and polish", isCompleted: false },
];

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
Tarjeta de tarea individual con capacidades completas de drag & drop, interacción y visualización de progreso.

## When to use
- Para mostrar tareas individuales en un kanban board
- Como elemento draggable en sistemas de gestión
- Para mostrar progreso de subtasks
- Cualquier contexto donde necesites cards de tarea interactivas

## Key Features
- ✅ **Drag & Drop** completo con @dnd-kit
- ✅ **Estados visuales** (hover, dragging, focus)
- ✅ **Progreso de subtasks** automático
- ✅ **Click handler** opcional
- ✅ **Accessibility** completo con ARIA labels
- ✅ **Drag handle visual** en hover
- ✅ **Keyboard navigation** (Enter/Space)

## Usage
\`\`\`tsx
// Como elemento draggable
<TaskCard 
  id="task-1"
  title="Build onboarding flow"
  description="Create user onboarding..."
  subtasks={subtasksArray}
  status="todo"
  onClick={() => openTaskModal()}
/>

// Como display simple (sin drag)
<TaskCard 
  id=""  // Sin ID = no draggable
  title="Task title"
  subtasks={[]}
  status="todo"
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
      description:
        "ID único para drag & drop. Si está vacío, la card no será draggable.",
    },
    title: {
      control: "text",
      description: "Título principal de la tarea",
    },
    description: {
      control: "text",
      description: "Descripción opcional de la tarea",
    },
    subtasks: {
      control: false,
      description: "Array de subtasks para mostrar progreso",
    },
    status: {
      control: "select",
      options: ["todo", "doing", "done"],
      description: "Estado actual de la tarea",
    },
    onClick: {
      action: "clicked",
      description: "Callback ejecutado al hacer click (si no está dragging)",
    },
    className: {
      table: { disable: true },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[280px]">
        <DragDropProvider>
          <Story />
        </DragDropProvider>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 CORE STORIES (Obligatorias)
// ============================================================================

export const Default: Story = {
  args: {
    id: "task-default",
    title: "Build UI for onboarding flow",
    description:
      "Create the user interface components for the new user onboarding experience",
    subtasks: mockSubtasks.slice(0, 4), // 2 of 4 completed
    status: "todo",
    onClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard estándar con drag & drop habilitado, descripción y progreso de subtasks.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-4xl">
      {/* Estados de dragging */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Estados de interacción
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">
              Draggable (hover para ver handle)
            </h4>
            <TaskCard
              id="task-draggable"
              title="Draggable Task"
              description="Pasa el mouse por encima para ver el drag handle"
              subtasks={mockSubtasks.slice(0, 3)}
              status="todo"
              onClick={fn()}
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">
              Solo clickeable (sin drag)
            </h4>
            <TaskCard
              id="" // Sin ID = no draggable
              title="Clickable Only"
              description="Solo se puede hacer click, no arrastrar"
              subtasks={mockSubtasks.slice(0, 2)}
              status="todo"
              onClick={fn()}
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Solo display</h4>
            <TaskCard
              id=""
              title="Display Only"
              description="Sin interacciones"
              subtasks={mockSubtasks.slice(0, 2)}
              status="todo"
              // Sin onClick
            />
          </div>
        </div>
      </div>

      {/* Estados de contenido */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Variaciones de contenido
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Sin descripción</h4>
            <TaskCard
              id="task-no-desc"
              title="Task without description"
              subtasks={mockSubtasks.slice(0, 3)}
              status="doing"
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Sin subtasks</h4>
            <TaskCard
              id="task-no-subs"
              title="Simple task without subtasks"
              description="This task has no subtasks to track"
              subtasks={[]}
              status="done"
            />
          </div>
        </div>
      </div>

      {/* Estados de progreso */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-600">
          Progreso de subtasks
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Sin completar (0/4)</h4>
            <TaskCard
              id="task-none"
              title="Not started yet"
              subtasks={mockSubtasks
                .slice(0, 4)
                .map((sub) => ({ ...sub, isCompleted: false }))}
              status="todo"
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Parcialmente (2/4)</h4>
            <TaskCard
              id="task-partial"
              title="In progress task"
              subtasks={mockSubtasks.slice(0, 4)}
              status="doing"
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-gray-500">Completado (3/3)</h4>
            <TaskCard
              id="task-complete"
              title="Completed task"
              subtasks={mockSubtasks
                .slice(0, 3)
                .map((sub) => ({ ...sub, isCompleted: true }))}
              status="done"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Todas las variaciones organizadas por interacción, contenido y progreso.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    id: "task-playground",
    title: "Experiment with this task",
    description:
      "Use the controls below to experiment with different properties",
    subtasks: mockSubtasks.slice(0, 3),
    status: "doing",
    onClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experimenta con diferentes propiedades usando los controles de abajo.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const KanbanContext: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-600">
        En contexto de Kanban Board
      </h3>
      <div className="flex overflow-x-auto gap-6 pb-4">
        {/* Simulando columnas de kanban */}
        <div className="flex-shrink-0 w-[280px] space-y-3">
          <div className="flex gap-2 items-center mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-600">TODO (2)</span>
          </div>

          <TaskCard
            id="kanban-task-1"
            title="Design new landing page"
            description="Create wireframes and mockups for the new landing page"
            subtasks={[
              { id: "k1", title: "Research competitors", isCompleted: true },
              { id: "k2", title: "Create wireframes", isCompleted: false },
              { id: "k3", title: "Design mockups", isCompleted: false },
            ]}
            status="todo"
            onClick={fn()}
          />

          <TaskCard
            id="kanban-task-2"
            title="Set up analytics"
            description="Implement Google Analytics and tracking"
            subtasks={[
              { id: "k4", title: "Create GA account", isCompleted: true },
              { id: "k5", title: "Install tracking code", isCompleted: false },
            ]}
            status="todo"
            onClick={fn()}
          />
        </div>

        <div className="flex-shrink-0 w-[280px] space-y-3">
          <div className="flex gap-2 items-center mb-4">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-600">DOING (1)</span>
          </div>

          <TaskCard
            id="kanban-task-3"
            title="Build authentication system"
            description="Implement login, register, and password reset"
            subtasks={[
              { id: "k6", title: "Backend API", isCompleted: true },
              { id: "k7", title: "Frontend forms", isCompleted: true },
              { id: "k8", title: "Email templates", isCompleted: false },
              { id: "k9", title: "Testing", isCompleted: false },
            ]}
            status="doing"
            onClick={fn()}
          />
        </div>

        <div className="flex-shrink-0 w-[280px] space-y-3">
          <div className="flex gap-2 items-center mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-600">DONE (1)</span>
          </div>

          <TaskCard
            id="kanban-task-4"
            title="Project setup"
            description="Initialize repository and development environment"
            subtasks={[
              { id: "k10", title: "Create repository", isCompleted: true },
              { id: "k11", title: "Set up CI/CD", isCompleted: true },
              { id: "k12", title: "Configure linting", isCompleted: true },
            ]}
            status="done"
            onClick={fn()}
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "TaskCards en el contexto real de un Kanban board con diferentes estados y progress.",
      },
    },
  },
};

export const VariousLengths: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-md">
      <h3 className="text-sm font-medium text-gray-600">
        Diferentes longitudes de contenido
      </h3>

      <TaskCard
        id="short-task"
        title="Short"
        subtasks={[]}
        status="todo"
        onClick={fn()}
      />

      <TaskCard
        id="medium-task"
        title="Medium length task title"
        description="This task has a medium length description that provides some context"
        subtasks={mockSubtasks.slice(0, 2)}
        status="doing"
        onClick={fn()}
      />

      <TaskCard
        id="long-task"
        title="Very long task title that might wrap to multiple lines and test the layout"
        description="This is a very long description that explains the task in great detail, providing comprehensive information about what needs to be done, why it's important, and what the expected outcome should be."
        subtasks={mockSubtasks}
        status="todo"
        onClick={fn()}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "TaskCards con diferentes longitudes de contenido para probar el layout responsive.",
      },
    },
  },
};

export const AccessibilityShowcase: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-md">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-600">
          Características de accesibilidad
        </h3>
        <p className="text-xs text-gray-500">
          Usa Tab para navegar, Enter/Space para activar, y drag para mover
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="mb-2 text-xs text-gray-500">Draggable + Clickeable</h4>
          <TaskCard
            id="a11y-full"
            title="Fully interactive task"
            description="Supports both drag & drop and click interactions"
            subtasks={mockSubtasks.slice(0, 2)}
            status="todo"
            onClick={() =>
              alert("Task clicked! En la app real esto abriría un modal.")
            }
          />
        </div>

        <div>
          <h4 className="mb-2 text-xs text-gray-500">Solo clickeable</h4>
          <TaskCard
            id=""
            title="Click-only task"
            description="No draggable, solo clickeable con keyboard support"
            subtasks={mockSubtasks.slice(0, 1)}
            status="doing"
            onClick={() => alert("Click-only task activated!")}
          />
        </div>

        <div>
          <h4 className="mb-2 text-xs text-gray-500">Solo display</h4>
          <TaskCard
            id=""
            title="Display-only task"
            description="No interactive, solo para mostrar información"
            subtasks={[]}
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
          "Demostración de las características de accesibilidad y diferentes niveles de interacción.",
      },
    },
  },
};
