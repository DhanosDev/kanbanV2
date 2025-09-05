import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Design System/Atoms/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Checkbox Component

A fundamental form element for binary selection in our Kanban application. Built with **Tailwind CSS v4** using semantic color tokens that automatically adapt to light/dark themes.

## Features

- 🎨 **Automatic theming**: Uses semantic design tokens (\`--color-text-primary\`, \`--color-border-base\`, etc.)
- ♿ **Fully accessible**: WCAG 2.1 AA compliant with proper label association
- 🎯 **TypeScript**: Fully typed with HTML input attribute support via \`...props\`
- ⚡ **CSS-only interactions**: Smooth hover effects and strikethrough on check
- 🎪 **Custom SVG checkmark**: Consistent appearance across all browsers

## Design Tokens

The component automatically adapts using these Tailwind v4 tokens:
- \`--color-text-primary\`: Black in light mode, white in dark mode
- \`--color-border-base\`: Medium grey with transparency
- \`--color-surface-input\`: White in light mode, dark grey in dark mode
- \`--color-main-purple\`: Brand color for checked state

## Accessibility Features

- Auto-generated unique IDs for proper label association
- Keyboard navigation (Tab to focus, Space to toggle)
- Screen reader compatibility with semantic markup
- High contrast mode support

## Usage

\`\`\`tsx
<Checkbox label="I accept the terms" />
<Checkbox id="custom-id" />
\`\`\`

Works with all standard HTML input attributes via \`...props\` spread.
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description:
        "Text label displayed next to the checkbox. Creates accessible label association.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
        category: "Content",
      },
    },
    id: {
      control: { type: "text" },
      description:
        "Unique identifier for the checkbox. Auto-generated if not provided.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "auto-generated" },
        category: "Accessibility",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 CORE STORIES
// ============================================================================

export const Default: Story = {
  args: {
    label: "I accept the terms and conditions",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Default Checkbox

The most common usage with a descriptive label. The component handles:
- Auto-generated unique ID for accessibility
- Proper label association via \`htmlFor\`
- Strikethrough effect on label when checked (CSS-only)

**Best for**: Form agreements, task completion, feature toggles
        `,
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-sm">
      <div>
        <p className="mb-2 text-sm font-semibold text-text-primary">
          With Labels
        </p>
        <div className="space-y-2">
          <Checkbox label="Default checkbox" />
          <Checkbox label="Custom ID example" id="my-custom-id" />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-text-primary">
          Without Labels
        </p>
        <div className="space-y-2">
          <Checkbox />
          <Checkbox id="table-select-1" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
### All Variations

Shows the component's flexibility with different configurations:

- **With/without labels**: Both use cases properly handled
- **Custom vs auto IDs**: Component generates unique IDs when needed
- **Consistent styling**: All variants follow the same design system
        `,
      },
    },
  },
};

// ============================================================================
// 💼 REAL-WORLD EXAMPLES
// ============================================================================

export const TaskList: Story = {
  render: () => (
    <div className="p-5 max-w-sm rounded-lg border bg-surface-input border-border-base">
      <h3 className="mb-4 text-lg font-semibold text-text-primary">
        Sprint Tasks
      </h3>
      <div className="space-y-3">
        <Checkbox label="Design system audit" />
        <Checkbox label="Update component library" />
        <Checkbox label="Write documentation" />
        <Checkbox label="Review pull requests" />
      </div>
      <div className="pt-3 mt-4 border-t border-border-base">
        <p className="text-sm text-text-primary/70">
          ✨ Notice the strikethrough effect when checking items
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
### Kanban Task List

Real-world usage in our application context. Shows:

- **Semantic theming**: Colors adapt to light/dark mode
- **CSS-only effects**: Strikethrough happens automatically  
- **Proper spacing**: Design system tokens for consistent layout
- **Natural behavior**: Browser handles state management
        `,
      },
    },
  },
};

export const FormIntegration: Story = {
  render: () => (
    <div className="p-5 max-w-md rounded-lg border bg-surface-input border-border-base">
      <h3 className="mb-4 text-lg font-semibold text-text-primary">
        Account Settings
      </h3>

      <form className="space-y-5">
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-text-primary">
            Notifications
          </legend>
          <div className="space-y-3">
            <Checkbox label="Email notifications for new tasks" />
            <Checkbox label="Weekly progress digest" />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-medium text-text-primary">
            Privacy
          </legend>
          <div className="space-y-3">
            <Checkbox label="Make my boards discoverable" />
            <Checkbox label="Allow team member invites" />
          </div>
        </fieldset>

        <button
          type="submit"
          className="px-4 py-2 w-full text-white rounded transition-colors bg-main-purple hover:bg-main-purple-hover"
        >
          Save Settings
        </button>
      </form>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
### Form Integration

Demonstrates proper form structure with semantic grouping:

- **Fieldset/Legend**: Groups related checkboxes accessibly
- **Natural submission**: Form gets checkbox values automatically
- **Design consistency**: Uses design system colors and spacing
        `,
      },
    },
  },
};

export const DataTable: Story = {
  render: () => (
    <div className="p-5 max-w-md rounded-lg border bg-surface-input border-border-base">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border-base">
            <th className="px-3 py-2 text-left">
              <Checkbox aria-label="Select all rows" />
            </th>
            <th className="px-3 py-2 text-sm font-medium text-left text-text-primary">
              Task
            </th>
            <th className="px-3 py-2 text-sm font-medium text-left text-text-primary">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border-base/50">
            <td className="px-3 py-2">
              <Checkbox aria-label="Select Design system task" />
            </td>
            <td className="px-3 py-2 text-sm text-text-primary">
              Design system
            </td>
            <td className="px-3 py-2 text-sm text-text-primary/70">
              In Progress
            </td>
          </tr>
          <tr className="border-b border-border-base/50">
            <td className="px-3 py-2">
              <Checkbox aria-label="Select Component library task" />
            </td>
            <td className="px-3 py-2 text-sm text-text-primary">
              Component library
            </td>
            <td className="px-3 py-2 text-sm text-text-primary/70">Done</td>
          </tr>
        </tbody>
      </table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
### Data Table Usage

Shows checkboxes in table context without visible labels:

- **Accessible**: Uses \`aria-label\` for screen readers
- **Semantic**: Table headers provide context
- **Consistent**: Same styling as labeled variants
        `,
      },
    },
  },
};

// ============================================================================
// 🎮 PLAYGROUND
// ============================================================================

export const Playground: Story = {
  args: {
    label: "Playground checkbox",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Interactive Playground

Use the **Controls** panel to experiment:

- **\`label\`**: Change text content or remove entirely
- **\`id\`**: Set custom ID or leave blank for auto-generation
- **Additional props**: Use \`...props\` for HTML input attributes

Try adding \`name\`, \`value\`, \`defaultChecked\`, etc. via the props spread.
        `,
      },
    },
  },
};
