import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within, userEvent } from "storybook/test";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Design System/Atoms/Input",
  component: Input,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Input

## What it does
Form input component with adaptive error positioning that responds to container width using container queries.

## When to use
- Text input fields in forms
- Email, password, and general text collection
- When you need responsive error messaging

## Key Features
- ✅ Adaptive error positioning (inline when space allows, below when constrained)
- ✅ Container query responsive behavior
- ✅ Focus states with purple accent
- ✅ Accessibility compliant

## Usage
\`\`\`tsx
<Input 
  label="Email" 
  placeholder="Enter your email"
  error="Required field"
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text displayed above the input",
    },
    error: {
      control: { type: "text" },
      description: "Error message - position adapts to container width",
    },
    variant: {
      control: { type: "select" },
      options: ["default", "error"],
      description:
        "Visual variant (automatically set to 'error' when error prop is provided)",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disables the input",
    },
    className: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Most common use case for form input fields. Ideal for general text collection.",
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    error: "Can't be empty",
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input with error state showing adaptive positioning based on container width.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Input label="Default State" placeholder="Enter text" />

      <Input
        label="With Error"
        placeholder="Enter text"
        error="This field is required"
      />

      <Input label="Disabled" placeholder="Enter text" disabled />

      <Input
        label="Disabled with Error"
        placeholder="Enter text"
        error="Error message"
        disabled
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All input variations organized by state and responsive behavior.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    label: "Interactive Input",
    placeholder: "Type something...",
    error: "Can't be empty",
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "🎮 Experiment with properties using the controls below.",
      },
    },
  },
};

export const ContainerSizes: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-600">
          Narrow Container (192px) - Error Below
        </h3>
        <div className="p-4 w-48 bg-orange-50 rounded border-2 border-orange-200">
          <Input
            label="Email"
            placeholder="Enter email"
            error="Please enter a valid email"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-600">
          Medium Container (320px) - Error Inline
        </h3>
        <div className="p-4 w-80 bg-green-50 rounded border-2 border-green-200">
          <Input
            label="Email"
            placeholder="Enter email"
            error="Can't be empty"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-600">
          Wide Container (500px) - Error Inline
        </h3>
        <div className="w-[500px] p-4 border-2 border-blue-200 bg-blue-50 rounded">
          <Input
            label="Email"
            placeholder="Enter email"
            error="Please enter a valid email address"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how error positioning adapts to different container widths using container queries.",
      },
    },
  },
};

export const FormContext: Story = {
  render: () => (
    <div className="p-6 w-80 bg-white rounded-lg border border-gray-200">
      <h3 className="mb-4 text-lg font-semibold">Sign Up</h3>
      <div className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          error="Please enter a valid email address"
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
        <button className="px-4 py-2 w-full text-white bg-purple-600 rounded-sm hover:bg-purple-700">
          Create Account
        </button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Real-world example in a form context showing validation and user interaction.",
      },
    },
  },
};

export const ResponsiveDemo: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="p-4 bg-blue-50 rounded border border-blue-200">
        <p className="mb-4 text-sm text-blue-700">
          <strong>Interactive Demo:</strong> Drag the bottom-right corner of the
          container below to see how the error message adapts in real-time.
        </p>
        <div className="resize-x overflow-auto min-w-[200px] max-w-[600px] w-80 p-4 border-2 border-dashed border-blue-300 bg-white rounded">
          <Input
            label="Resizable Demo"
            placeholder="Watch the error position change"
            error="This error adapts to container width"
          />
        </div>
        <p className="mt-2 text-gray-800 text-md">
          💡 Resize handle appears on bottom-right corner
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="p-3 w-48 rounded border border-red-200 bg-red-100/15">
          <p className="mb-2 text-xs font-medium text-red-700">
            Small (192px) → Error Below
          </p>
          <Input label="Email" placeholder="Enter email" error="Required" />
        </div>
        <div className="p-3 w-80 bg-green-50 rounded border border-green-200">
          <p className="mb-2 text-xs font-medium text-green-700">
            Large (320px) → Error Inline
          </p>
          <Input
            label="Email"
            placeholder="Enter email"
            error="Invalid format"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo with resizable container and side-by-side comparison to see the adaptive error behavior in action.",
      },
    },
  },
};

export const AccessibilityTest: Story = {
  args: {
    label: "Test Input",
    placeholder: "Enter test data",
    error: "Validation error",
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Test Input");

    // Test basic accessibility
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAttribute("id");

    // Test that error message exists (using getAllByText since we have 2 instances)
    const errorTexts = canvas.getAllByText("Validation error");
    await expect(errorTexts).toHaveLength(2); // One inline, one below

    // Test keyboard interaction
    await userEvent.click(input);
    await expect(input).toHaveFocus();

    // Test typing
    await userEvent.type(input, "test@example.com");
    await expect(input).toHaveValue("test@example.com");

    // Test focus styles (check that focus classes are present in className)
    await expect(input.className).toContain("focus:border-red"); // Error state uses red border

    // Test label association
    await expect(input).toHaveAccessibleName("Test Input");

    // Test that input has proper ID association
    const label = canvas.getByText("Test Input");
    const inputId = input.getAttribute("id");
    await expect(label).toHaveAttribute("for", inputId);
  },
  parameters: {
    docs: {
      description: {
        story:
          "Automated accessibility and interaction testing for the input component.",
      },
    },
  },
};
