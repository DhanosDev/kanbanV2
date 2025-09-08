import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColumnBadge } from "./ColumnBadge";

const meta: Meta<typeof ColumnBadge> = {
  title: "Design System/Atoms/ColumnBadge",
  component: ColumnBadge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# ColumnBadge

## What it does
Badge que muestra el título de una columna kanban con un indicador de color y contador de tasks.

## When to use
- Headers de columnas en kanban boards
- Cualquier categorización que necesite color + contador
- Estados con progreso visual

## Key Features
- ✅ Color customizable por columna
- ✅ Contador dinámico
- ✅ Typography consistente
- ✅ Accesible y semántico

## Usage
\`\`\`tsx
<ColumnBadge title="TODO" count={4} color="#49C4E5" />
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
    count: {
      control: { type: "number", min: 0 },
      description: "Número de tasks en la columna",
    },
    color: {
      control: "color",
      description: "Color del indicador circular",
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
    count: 4,
    color: "#49C4E5",
  },
  parameters: {
    docs: {
      description: {
        story: "Badge estándar para columna TODO con el color por defecto.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-600">
          Estados típicos de kanban
        </h3>
        <div className="flex flex-col gap-3">
          <ColumnBadge title="TODO" count={4} color="#49C4E5" />
          <ColumnBadge title="DOING" count={6} color="#8471F2" />
          <ColumnBadge title="DONE" count={7} color="#67E2AE" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-600">
          Diferentes cantidades
        </h3>
        <div className="flex flex-col gap-3">
          <ColumnBadge title="Empty Column" count={0} color="#EA5555" />
          <ColumnBadge title="High Volume" count={23} color="#FF9D43" />
          <ColumnBadge title="Single Task" count={1} color="#635FC7" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Todas las variaciones comunes organizadas por contexto de uso.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    title: "IN REVIEW",
    count: 12,
    color: "#FF9D43",
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experimenta con diferentes títulos, colores y contadores usando los controles de abajo.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const KanbanHeader: Story = {
  render: () => (
    <div className="w-[280px] p-4 bg-gray-50 rounded-lg">
      <ColumnBadge title="IN PROGRESS" count={8} color="#8471F2" />
      <div className="mt-4 space-y-2">
        <div className="p-3 h-20 bg-white rounded border shadow-sm">
          <div className="text-sm font-medium">
            Build UI for onboarding flow
          </div>
          <div className="mt-1 text-xs text-gray-500">0 of 6 subtasks</div>
        </div>
        <div className="p-3 h-20 bg-white rounded border shadow-sm">
          <div className="text-sm font-medium">Design settings pages</div>
          <div className="mt-1 text-xs text-gray-500">1 of 3 subtasks</div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Como se ve el badge en el contexto real de una columna kanban con tasks.",
      },
    },
  },
};

export const CustomWorkflow: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-600">
        Workflow personalizado de desarrollo
      </h3>
      <div className="flex gap-6">
        <ColumnBadge title="BACKLOG" count={15} color="#94A3B8" />
        <ColumnBadge title="READY" count={3} color="#3B82F6" />
        <ColumnBadge title="DEVELOPMENT" count={5} color="#F59E0B" />
        <ColumnBadge title="CODE REVIEW" count={2} color="#8B5CF6" />
        <ColumnBadge title="QA" count={4} color="#EF4444" />
        <ColumnBadge title="DEPLOYED" count={12} color="#10B981" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Ejemplo de workflow de desarrollo con múltiples estados y colores diferenciados.",
      },
    },
  },
};
