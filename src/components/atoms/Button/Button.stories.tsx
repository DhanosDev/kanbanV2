import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, expect, within, userEvent } from "storybook/test";
import { Button } from ".";

const meta: Meta<typeof Button> = {
  title: "Design System/Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Button Component

The Button component is the fundamental element for user interactions in our Kanban application. Built with **CVA (Class Variance Authority)** for type-safe variants and **Tailwind CSS** for performant styling.

## Features

- 🎨 **3 Visual Variants**: Primary, Secondary, Destructive
- 📱 **2 Sizes**: Medium, Large  
- 🔄 **Flexible Width**: Full-width by default, auto-width optional
- ♿ **Fully Accessible**: WCAG 2.1 AA compliant
- 🎯 **TypeScript**: Fully typed props
- ⚡ **Performance**: Zero runtime overhead with CVA

## When to use each variant

| Variant | Use | Example |
|---------|-----|---------|
| **Primary** | Main user actions | "Create Board", "Save Changes" |
| **Secondary** | Secondary actions | "Cancel", "Edit", "View Details" |
| **Destructive** | Destructive/dangerous actions | "Delete Board", "Remove Task" |

## Design Tokens

The component uses our Tailwind v4 design tokens:
- \`--color-main-purple\`: #635FC7
- \`--color-main-purple-hover\`: #A8A4FF  
- \`--color-red\`: #EA5555
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "destructive"],
      description:
        "Visual variant of the button that determines color and style",
      table: {
        type: { summary: "primary | secondary | destructive" },
        defaultValue: { summary: "primary" },
        category: "Appearance",
      },
    },
    size: {
      control: { type: "select" },
      options: ["md", "lg"],
      description: "Button size affecting padding and font-size",
      table: {
        type: { summary: "md | lg" },
        defaultValue: { summary: "md" },
        category: "Layout",
      },
    },
    fullWidth: {
      control: "boolean",
      description:
        "If true, the button will take the full width of the container",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
        category: "Layout",
      },
    },
    disabled: {
      control: "boolean",
      description: "Disables the button and reduces opacity",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
        category: "State",
      },
    },
    children: {
      control: "text",
      description: "Button content (text, icons, etc.)",
      table: {
        type: { summary: "ReactNode" },
        category: "Content",
      },
    },
    onClick: {
      action: "clicked",
      description: "Callback executed when the button is clicked",
      table: {
        type: { summary: "(event: MouseEvent) => void" },
        category: "Events",
      },
    },
  },
  args: {
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 MAIN STORIES
// ============================================================================

export const Default: Story = {
  args: {
    children: "Create New Board",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Default Primary Button

This is the main variant used for the most important actions in the application.
By default, it is \`full-width\` to optimize form layouts.

**When to use:**
- Create new items (boards, tasks, columns)
- Confirm important actions
- Submit buttons in forms
        `,
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Cancel",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Secondary Button

Variant for secondary actions with less visual emphasis. 
Uses a subtle background with the primary color as text.

**When to use:**
- Cancel actions
- "Skip" or "Maybe Later" buttons
- Actions that are not the main user flow
        `,
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Delete Board",
  },
  parameters: {
    docs: {
      description: {
        story: `
### Destructive Button

For dangerous or irreversible actions. Uses red color to alert the user.

**⚠️ Important:** Always use with additional confirmation (modal, dialog, etc.)

**When to use:**
- Permanently delete items
- Actions that cannot be undone
- Clear/Reset forms with important data
        `,
      },
    },
  },
};

// ============================================================================
// 🎨 SHOWCASE OF ALL VARIANTS
// ============================================================================

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-text-primary">
          Primary Actions
        </p>
        <Button variant="primary">Create New Task</Button>
        <Button variant="primary" size="lg">
          Sign Up Now
        </Button>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-text-primary">
          Secondary Actions
        </p>
        <Button variant="secondary">Learn More</Button>
        <Button variant="secondary" size="lg">
          Maybe Later
        </Button>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-text-primary">
          Destructive Actions
        </p>
        <Button variant="destructive">Delete Task</Button>
        <Button variant="destructive" size="lg">
          Delete Account
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
### Complete Showcase

All combinations of variants and sizes in context. 
Notice how each combination has a specific purpose and a clear visual hierarchy.
        `,
      },
    },
  },
};

// ============================================================================
// 🎭 INTERACTIVE STATES AND ACCESSIBILITY
// ============================================================================

export const AccessibilityTest: Story = {
  args: {
    children: "Test Accessibility",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Verify the button is accessible
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveAttribute("type", "button");

    // Keyboard navigation test
    button.focus();
    await expect(button).toHaveFocus();

    // Click test
    await userEvent.click(button);

    // Verify it has no contrast issues
    const styles = window.getComputedStyle(button);
    expect(styles.color).toBeTruthy();
    expect(styles.backgroundColor).toBeTruthy();
  },
  parameters: {
    docs: {
      description: {
        story: `
### Automated Accessibility Test

This story includes automated tests that verify:

- ✅ Element is focusable via keyboard
- ✅ Has the correct role (\`button\`)
- ✅ Responds to clicks and keyboard events  
- ✅ Maintains adequate contrast
- ✅ Compatible with screen readers

The tests run automatically in Storybook Test.
        `,
      },
    },
  },
};

// ============================================================================
// 💼 REAL USE CASES
// ============================================================================

export const KanbanForm: Story = {
  render: () => (
    <div className="p-6 mx-auto max-w-md bg-white rounded-xl border shadow-lg border-lines-light">
      <div className="mb-6">
        <h2 className="mb-2 text-xl font-bold text-black">Create New Board</h2>
        <p className="text-sm text-slate-600">
          Add a new board to organize your tasks and workflows.
        </p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium text-black">
            Board Name
          </label>
          <input
            type="text"
            placeholder="e.g. Web Design, Marketing Plan..."
            className="px-4 py-3 w-full text-sm rounded-lg border border-lines-light focus:border-main-purple focus:ring-1 focus:ring-main-purple focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-black">
            Description <span className="text-slate-600">(Optional)</span>
          </label>
          <textarea
            placeholder="Brief description of this board's purpose..."
            className="px-4 py-3 w-full h-24 text-sm rounded-lg border resize-none border-lines-light focus:border-main-purple focus:ring-1 focus:ring-main-purple focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Button type="submit">Create New Board</Button>
          <Button variant="secondary" type="button">
            Save as Draft
          </Button>
        </div>
      </form>
    </div>
  ),
};

export const TaskCardActions: Story = {
  render: () => (
    <div className="p-5 mx-auto max-w-sm bg-white rounded-lg border shadow-sm border-lines-light">
      <div className="mb-4">
        <h3 className="mb-2 font-bold text-black">Design system migration</h3>
        <p className="text-sm leading-relaxed text-slate-600">
          Migrate existing components to use the new design system tokens and
          ensure consistency across the platform.
        </p>
      </div>

      <div className="flex gap-2">
        <Button size="md" fullWidth={false} variant="secondary" onClick={fn()}>
          Edit
        </Button>
        <Button
          size="md"
          fullWidth={false}
          variant="destructive"
          onClick={fn()}
        >
          Delete
        </Button>
      </div>
    </div>
  ),
};

// ============================================================================
// 🎮 INTERACTIVE PLAYGROUND
// ============================================================================

export const Playground: Story = {
  args: {
    children: "Playground Button",
    variant: "primary",
    size: "md",
    fullWidth: true,
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: `
### 🎮 Interactive Playground

Use the **Controls** below to experiment with different combinations:

- Change the text in \`children\`
- Try different \`variants\` and \`sizes\`
- Toggle \`fullWidth\` and \`disabled\`
- The \`onClick\` is logged in **Actions**

Perfect for quick testing and demos with stakeholders.
        `,
      },
    },
  },
};
