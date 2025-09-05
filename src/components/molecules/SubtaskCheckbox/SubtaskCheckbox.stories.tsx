import type { Meta, StoryObj } from "@storybook/react-vite";
import { SubtaskCheckbox } from "./SubtaskCheckbox";

const meta: Meta<typeof SubtaskCheckbox> = {
  title: "Design System/Molecules/SubtaskCheckbox",
  component: SubtaskCheckbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# SubtaskCheckbox

## What it does
Un checkbox envuelto en un contenedor con estados visuales que cambia el color de fondo según la interacción y estado del checkbox.

## When to use
- Para listas de subtareas o items completables
- Cuando necesitas dar más prominencia visual al checkbox
- En interfaces donde el estado completed debe ser muy evidente

## Key Features
- ✅ Estados visuales diferenciados (idle, hover, completed)
- ✅ Contenedor responsive con padding y border radius
- ✅ Transiciones suaves entre estados
- ✅ Accessibility compliant (hereda del Checkbox base)

## Usage
\`\`\`tsx
<SubtaskCheckbox label="Complete this task" />
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    className: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 CORE STORIES (Obligatorias)
// ============================================================================

export const Default: Story = {
  args: {
    label: "Complete this subtask",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Estado por defecto para subtareas. Ideal para listas de tareas o checklists.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-3 w-80">
      <SubtaskCheckbox label="Idle state - Ready to complete" />
      <SubtaskCheckbox label="Hover state - Move your mouse over this" />
      <SubtaskCheckbox label="Completed state - Already done" />
      <SubtaskCheckbox label="Without much text" />
      <SubtaskCheckbox label="With a very long text that should wrap properly and still look good in the container" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Todas las variaciones del SubtaskCheckbox mostrando los diferentes estados visuales.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    label: "Experiment with this subtask",
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experimenta con las propiedades usando los controles de abajo.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const TaskListContext: Story = {
  render: () => (
    <div className="p-6 mx-auto max-w-md rounded-xl shadow-sm bg-surface-primary">
      <h3 className="mb-4 text-lg font-semibold text-text-primary">
        Project Setup Tasks
      </h3>
      <div className="space-y-2">
        <SubtaskCheckbox label="Set up development environment" />
        <SubtaskCheckbox label="Create project structure" />
        <SubtaskCheckbox label="Configure ESLint and Prettier" />
        <SubtaskCheckbox label="Set up Storybook" />
        <SubtaskCheckbox label="Write initial documentation" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Ejemplo real en contexto de una lista de tareas de proyecto, mostrando cómo se ve en una interfaz real.",
      },
    },
  },
};
