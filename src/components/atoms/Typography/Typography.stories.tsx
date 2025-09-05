import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "./Typography";

const meta: Meta<typeof Typography> = {
  title: "Design System/Atoms/Typography",
  component: Typography,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Typography

## What it does
Typography component for consistent text rendering across the Kanban application. Built with CVA for type-safe variants and optimal performance.

## When to use
- All text content in the application
- Headings for section and page titles
- Body text for content and descriptions
- When you need consistent typography hierarchy

## Key Features
- ✅ 4 heading variants (XL, L, M, S) for content hierarchy
- ✅ 2 body variants (L, M) for different content types
- ✅ 5 color variants for semantic meaning
- ✅ Semantic HTML mapping with accessibility support
- ✅ Type-safe props with CVA

## Usage
\`\`\`tsx
<Typography variant="heading-xl" as="h1">Page Title</Typography>
<Typography variant="body-l">Important content</Typography>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "heading-xl",
        "heading-l",
        "heading-m",
        "heading-s",
        "body-l",
        "body-m",
      ],
      description: "Visual variant determining size and style",
    },
    color: {
      control: { type: "select" },
      options: ["primary", "secondary", "purple", "red", "white"],
      description: "Text color variant",
    },
    as: {
      control: { type: "select" },
      options: ["h1", "h2", "h3", "h4", "p", "span", "div"],
      description: "HTML element to render",
    },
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
    variant: "body-m",
    children: "Default typography for regular content",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default body text for most content. Optimized for readability and scan-ability.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-2xl">
      {/* Headings */}
      <div className="space-y-3">
        <Typography variant="heading-s" color="secondary">
          HEADINGS
        </Typography>
        <Typography variant="heading-xl" as="h1">
          Heading XL - Main page titles
        </Typography>
        <Typography variant="heading-l" as="h2">
          Heading L - Section titles
        </Typography>
        <Typography variant="heading-m" as="h3">
          Heading M - Subsection titles
        </Typography>
        <Typography variant="heading-s" as="h4">
          Heading S - Small headings and labels
        </Typography>
      </div>

      {/* Body text */}
      <div className="space-y-3">
        <Typography variant="heading-s" color="secondary">
          BODY TEXT
        </Typography>
        <Typography variant="body-l">
          Body L - Important content like descriptions, key information, and
          highlighted text that needs more visual weight.
        </Typography>
        <Typography variant="body-m">
          Body M - Regular content, form labels, button text, and general
          interface copy. This is the most commonly used variant.
        </Typography>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <Typography variant="heading-s" color="secondary">
          COLOR VARIANTS
        </Typography>
        <div className="space-y-2">
          <Typography variant="body-l" color="primary">
            Primary - Main content text
          </Typography>
          <Typography variant="body-l" color="secondary">
            Secondary - Supporting text
          </Typography>
          <Typography variant="body-l" color="purple">
            Purple - Interactive or branded text
          </Typography>
          <Typography variant="body-l" color="red">
            Red - Error or warning text
          </Typography>
          <div className="p-3 bg-gray-900 rounded">
            <Typography variant="body-l" color="white">
              White - Text on dark backgrounds
            </Typography>
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete overview of all typography variants organized by type and usage context.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    variant: "heading-m",
    color: "primary",
    children: "Experiment with typography variants",
  },
  parameters: {
    docs: {
      description: {
        story:
          "🎮 Experiment with different variants and colors using the controls below.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const KanbanCardContent: Story = {
  render: () => (
    <div className="p-4 max-w-sm bg-white rounded-lg border border-gray-200 shadow-sm">
      <Typography variant="heading-m" as="h3" className="mb-2">
        Design new homepage
      </Typography>
      <Typography variant="body-m" color="secondary" className="mb-3">
        Create wireframes and mockups for the new homepage layout focusing on
        user experience and conversion optimization.
      </Typography>
      <div className="flex gap-2 items-center">
        <Typography variant="heading-s" color="purple">
          DESIGN
        </Typography>
        <Typography variant="body-m" color="secondary">
          • 3 subtasks
        </Typography>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Real example showing typography in a Kanban card with different variants working together for content hierarchy.",
      },
    },
  },
};

export const PageHeaderExample: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <div className="pb-4 border-b border-gray-200">
        <Typography variant="heading-xl" as="h1" className="mb-2">
          Platform Launch
        </Typography>
        <Typography variant="body-l" color="secondary">
          A comprehensive project to launch our new platform with marketing
          campaigns, technical implementations, and user onboarding flows.
        </Typography>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="text-center">
          <Typography variant="heading-l" color="purple">
            24
          </Typography>
          <Typography variant="body-m" color="secondary">
            Total Tasks
          </Typography>
        </div>
        <div className="text-center">
          <Typography variant="heading-l" color="purple">
            8
          </Typography>
          <Typography variant="body-m" color="secondary">
            Completed
          </Typography>
        </div>
        <div className="text-center">
          <Typography variant="heading-l" color="red">
            3
          </Typography>
          <Typography variant="body-m" color="secondary">
            Overdue
          </Typography>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Real page header example demonstrating hierarchy and color usage for different content types and states.",
      },
    },
  },
};
