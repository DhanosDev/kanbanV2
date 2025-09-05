import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, expect, within, userEvent } from "storybook/test";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";
import { cn } from "@/utils/cn";

const meta: Meta<typeof ThemeToggle> = {
  title: "Design System/Molecules/ThemeToggle",
  component: ThemeToggle,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Theme Toggle

## What it does
Specialized toggle for switching between light and dark themes with visual sun/moon icons.

## When to use
- Theme switching in headers or navigation bars
- User preference settings for color schemes
- When NOT to use: For non-theme related toggles (use Switch instead)

## Key Features
- ✅ Visual sun/moon icons that respond to state
- ✅ Built on top of Switch component
- ✅ Centered layout with consistent spacing
- ✅ Accessible with proper ARIA

## Usage
\`\`\`tsx
<ThemeToggle onChange={(isDark) => setTheme(isDark ? 'dark' : 'light')} />
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isDarkMode: {
      control: "boolean",
      description: "Controls dark mode state",
    },
    disabled: {
      control: "boolean",
      description: "Disables the toggle",
    },
    onChange: {
      action: "theme-changed",
      description: "Callback when theme changes",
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
    onChange: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default theme toggle starting in light mode. Most common usage pattern.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 w-80">
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-text-primary">States</h4>
        <div className="space-y-3">
          <div className="flex flex-col gap-2">
            <ThemeToggle isDarkMode={false} />
            <span className="text-xs text-center text-medium-grey">
              Light mode (sun active)
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <ThemeToggle isDarkMode={true} />
            <span className="text-xs text-center text-medium-grey">
              Dark mode (moon active)
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <ThemeToggle disabled />
            <span className="text-xs text-center text-medium-grey">
              Disabled state
            </span>
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All states showing icon color changes and switch behavior.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    isDarkMode: false,
    disabled: false,
    onChange: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: "🎮 Experiment with properties using the controls below.",
      },
    },
  },
};

// ============================================================================
// 💼 CASOS DE USO REALES
// ============================================================================

export const NavigationHeader: Story = {
  render: () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    return (
      <div
        className={cn(
          "mx-auto w-full max-w-lg rounded-lg border transition-colors duration-300",
          isDarkMode
            ? "text-white bg-gray-900 border-gray-700"
            : "text-gray-900 bg-white border-gray-200"
        )}
      >
        <header className="flex justify-between items-center p-4">
          <div className="flex gap-3 items-center">
            <div className="flex justify-center items-center w-8 h-8 rounded-lg bg-main-purple">
              <span className="text-sm font-bold text-white">K</span>
            </div>
            <h1 className="font-semibold">Kanban App</h1>
          </div>

          <div className="w-32">
            <ThemeToggle isDarkMode={isDarkMode} onChange={setIsDarkMode} />
          </div>
        </header>

        <div className="px-4 pb-4">
          <div
            className={cn(
              "p-3 text-sm rounded",
              isDarkMode ? "bg-gray-800" : "bg-gray-50"
            )}
          >
            Current theme: <strong>{isDarkMode ? "Dark" : "Light"}</strong>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Real example in a navigation header showing theme switching with live preview.",
      },
    },
  },
};

export const UserSettings: Story = {
  render: () => {
    const [settings, setSettings] = useState({
      darkMode: false,
      notifications: true,
      autoSave: true,
    });

    const updateTheme = (isDark: boolean) => {
      setSettings((prev) => ({ ...prev, darkMode: isDark }));
    };

    return (
      <div className="p-6 w-96 bg-white rounded-lg border border-gray-200">
        <h3 className="mb-6 text-lg font-semibold text-text-primary">
          User Preferences
        </h3>

        <div className="space-y-4">
          <div className="flex flex-col gap-3">
            <div>
              <h4 className="font-medium text-text-primary">Appearance</h4>
              <p className="text-sm text-medium-grey">
                Choose your preferred color scheme
              </p>
            </div>
            <ThemeToggle
              isDarkMode={settings.darkMode}
              onChange={updateTheme}
            />
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-primary">
                  Push notifications
                </span>
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      notifications: e.target.checked,
                    }))
                  }
                  className="rounded"
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-primary">Auto-save</span>
                <input
                  type="checkbox"
                  checked={settings.autoSave}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      autoSave: e.target.checked,
                    }))
                  }
                  className="rounded"
                />
              </div>
            </div>
          </div>

          <div
            className={cn(
              "p-3 rounded text-xs",
              settings.darkMode
                ? "bg-gray-800 text-gray-200"
                : "bg-gray-50 text-gray-600"
            )}
          >
            <strong>Visual feedback:</strong> Icons change color based on active
            theme
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Theme toggle in a user settings panel with visual feedback explanation.",
      },
    },
  },
};

// ============================================================================
// 🧪 TESTING (Solo componentes interactivos)
// ============================================================================

export const AccessibilityTest: Story = {
  args: {
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const toggleElement = canvas.getByRole("checkbox");

    // Accessibility tests
    await expect(toggleElement).toBeInTheDocument();
    await expect(toggleElement).toHaveAttribute("type", "checkbox");

    // Initial state (light mode)
    await expect(toggleElement).not.toBeChecked();

    // Toggle to dark mode
    await userEvent.click(toggleElement);
    await expect(toggleElement).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(true);

    // Toggle back to light mode
    await userEvent.click(toggleElement);
    await expect(toggleElement).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(false);

    // Keyboard interaction
    toggleElement.focus();
    await userEvent.keyboard(" "); // Space bar
    await expect(toggleElement).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(true);
  },
  parameters: {
    docs: {
      description: {
        story:
          "Automated tests for accessibility and theme switching interactions.",
      },
    },
  },
};
