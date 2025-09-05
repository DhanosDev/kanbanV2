import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect, within, userEvent } from "storybook/test";
import { Switch } from "./Switch";
import { useState } from "react";

const meta: Meta<typeof Switch> = {
  title: "Design System/Atoms/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Switch

## What it does
Toggle component for enabling/disabling options with immediate effect.

## When to use
- Settings that can be on/off (notifications, dark mode)
- Binary choices without confirmation dialogs
- When NOT to use: For choices requiring confirmation

## Key Features
- ✅ Controlled & uncontrolled modes
- ✅ Accessible with proper ARIA
- ✅ Disabled state support
- ✅ Optional labels

## Usage
\`\`\`tsx
<Switch label="Dark mode" />
<Switch checked={enabled} onChange={setEnabled} />
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Disables the switch",
    },
    label: {
      control: "text", 
      description: "Optional descriptive label",
    },
    checked: {
      control: "boolean",
      description: "Controlled state",
    },
    onChange: {
      action: "changed",
      description: "Callback when state changes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 🎯 CORE STORIES (Required)
// ============================================================================

export const Default: Story = {
  args: {
    label: "Enable notifications",
    onChange: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: "Most common usage with a descriptive label."
      }
    }
  }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-700">States</h4>
        <div className="space-y-2">
          <Switch label="Default state" />
          <Switch label="Checked state" checked={true} />
          <Switch label="Disabled unchecked" disabled />
          <Switch label="Disabled checked" checked={true} disabled />
          <Switch /> {/* No label */}
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All visual states organized by functionality."
      }
    }
  }
};

export const Playground: Story = {
  args: {
    label: "Try me out",
    checked: false,
    disabled: false,
    onChange: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: "🎮 Experiment with properties using the controls below."
      }
    }
  }
};

// ============================================================================
// 💼 REAL USE CASES
// ============================================================================

export const SettingsForm: Story = {
  render: () => {
    const [settings, setSettings] = useState({
      notifications: true,
      darkMode: false,
      autoSave: true,
    });

    const updateSetting = (key: keyof typeof settings) => (checked: boolean) => {
      setSettings(prev => ({ ...prev, [key]: checked }));
    };

    return (
      <div className="w-80 p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">User Preferences</h3>
        <div className="space-y-4">
          <Switch
            label="Push notifications"
            checked={settings.notifications}
            onChange={updateSetting('notifications')}
          />
          <Switch
            label="Dark mode"
            checked={settings.darkMode}
            onChange={updateSetting('darkMode')}
          />
          <Switch
            label="Auto-save drafts"
            checked={settings.autoSave}
            onChange={updateSetting('autoSave')}
          />
        </div>
        
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
          <strong>Current settings:</strong>
          <pre className="mt-1">{JSON.stringify(settings, null, 2)}</pre>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Real example in a settings form showing multiple controlled switches."
      }
    }
  }
};

export const FeatureToggle: Story = {
  render: () => {
    const [isEnabled, setIsEnabled] = useState(false);

    return (
      <div className="w-96 p-6 bg-white rounded-lg border">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">Beta Features</h4>
            <p className="text-sm text-gray-600">
              Enable experimental features (may be unstable)
            </p>
          </div>
          <Switch
            checked={isEnabled}
            onChange={setIsEnabled}
          />
        </div>
        
        {isEnabled && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
            <p className="text-sm text-blue-800">
              🚀 Beta features are now enabled! New experimental options will appear.
            </p>
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Feature toggle pattern with conditional UI feedback."
      }
    }
  }
};

// ============================================================================
// 🧪 TESTING (Combined accessibility & interaction)
// ============================================================================

export const AccessibilityTest: Story = {
  args: {
    label: "Test switch",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const switchElement = canvas.getByRole("checkbox");
    
    // Accessibility tests
    await expect(switchElement).toBeInTheDocument();
    await expect(switchElement).toHaveAttribute("type", "checkbox");
    
    // Initial state
    await expect(switchElement).not.toBeChecked();
    
    // Interaction test
    await userEvent.click(switchElement);
    await expect(switchElement).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(true);
    
    // Toggle back
    await userEvent.click(switchElement);
    await expect(switchElement).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(false);
    
    // Keyboard interaction
    switchElement.focus();
    await userEvent.keyboard(" "); // Space bar
    await expect(switchElement).toBeChecked();
  },
  parameters: {
    docs: {
      description: {
        story: "Automated tests for accessibility and user interactions."
      }
    }
  }
};
