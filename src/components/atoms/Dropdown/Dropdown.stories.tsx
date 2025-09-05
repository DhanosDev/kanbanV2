import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within, userEvent } from "storybook/test";
import { Dropdown } from "./Dropdown";

const meta: Meta<typeof Dropdown> = {
  title: "Design System/Atoms/Dropdown",
  component: Dropdown,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Dropdown

## What it does
Custom dropdown component with 8px gap, rounded list borders, and full keyboard navigation.

## When to use
- Select from predefined options in forms
- Single choice selection with limited options
- When you need consistent styling across themes

## Key Features
- ✅ 8px gap between trigger and dropdown list
- ✅ Rounded borders on dropdown list (8px)
- ✅ Dark/light theme support
- ✅ Keyboard navigation (arrows, enter, escape)
- ✅ Accessibility compliant

## Usage
\`\`\`tsx
<Dropdown 
  label="Select option" 
  options={[
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" }
  ]}
/>
\`\`\`
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "error"],
      description:
        "Visual variant (automatically set to 'error' when error prop is provided)",
    },
    label: {
      control: { type: "text" },
      description: "Label text displayed above the dropdown",
    },
    error: {
      control: { type: "text" },
      description: "Error message displayed below the dropdown",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text when no option is selected",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disables the dropdown",
    },
    className: { table: { disable: true } },
    id: { table: { disable: true } },
    value: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions = [
  { value: "option1", label: "Opción 1" },
  { value: "option2", label: "Opción 2" },
  { value: "option3", label: "Opción 3" },
  { value: "option4", label: "Opción 4" },
];

// ============================================================================
// 🎯 CORE STORIES (Obligatorias)
// ============================================================================

export const Default: Story = {
  args: {
    options: defaultOptions,
  },
  parameters: {
    docs: {
      description: {
        story:
          "El caso de uso más común. Ideal para selección simple de opciones predefinidas.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2 text-sm font-medium">Default</h3>
        <Dropdown options={defaultOptions} placeholder="Seleccionar opción" />
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium">With Label</h3>
        <Dropdown
          label="Categoría"
          options={defaultOptions}
          placeholder="Seleccionar categoría"
        />
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium">Error State</h3>
        <Dropdown
          label="Campo requerido"
          options={defaultOptions}
          error="Debes seleccionar una opción válida"
          placeholder="Seleccionar..."
        />
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium">Disabled</h3>
        <Dropdown
          label="Campo deshabilitado"
          options={defaultOptions}
          disabled
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Todas las variaciones del dropdown organizadas por estado.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    label: "Dropdown interactivo",
    placeholder: "Selecciona una opción...",
    options: defaultOptions,
    error: "",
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

export const FormContext: Story = {
  render: () => (
    <div className="p-6 bg-white rounded-lg border border-gray-200">
      <h3 className="mb-4 text-lg font-semibold">Configuración de perfil</h3>
      <div className="space-y-4">
        <Dropdown
          label="País"
          options={[
            { value: "mx", label: "México" },
            { value: "us", label: "Estados Unidos" },
            { value: "ca", label: "Canadá" },
            { value: "es", label: "España" },
          ]}
          placeholder="Seleccionar país"
        />

        <Dropdown
          label="Zona horaria"
          options={[
            { value: "america/mexico_city", label: "Ciudad de México (GMT-6)" },
            { value: "america/cancun", label: "Cancún (GMT-5)" },
            { value: "america/tijuana", label: "Tijuana (GMT-8)" },
          ]}
          placeholder="Seleccionar zona horaria"
        />

        <button className="px-4 py-2 w-full text-white bg-purple-600 rounded-sm hover:bg-purple-700">
          Guardar configuración
        </button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Ejemplo real de dropdowns en un formulario de configuración de perfil.",
      },
    },
  },
};

export const FilterContext: Story = {
  render: () => (
    <div className="p-4 bg-gray-50 rounded-lg border">
      <h3 className="mb-3 text-sm font-medium text-gray-700">
        Filtros de búsqueda
      </h3>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Dropdown
          label="Categoría"
          options={[
            { value: "electronics", label: "Electrónicos" },
            { value: "clothing", label: "Ropa" },
            { value: "books", label: "Libros" },
            { value: "home", label: "Hogar" },
          ]}
          placeholder="Todas"
        />

        <Dropdown
          label="Precio"
          options={[
            { value: "low", label: "Menor a $500" },
            { value: "medium", label: "$500 - $2000" },
            { value: "high", label: "Mayor a $2000" },
          ]}
          placeholder="Cualquier precio"
        />

        <Dropdown
          label="Disponibilidad"
          options={[
            { value: "in_stock", label: "En stock" },
            { value: "out_of_stock", label: "Agotado" },
            { value: "pre_order", label: "Pre-orden" },
          ]}
          placeholder="Cualquiera"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Uso real en filtros de búsqueda mostrando múltiples dropdowns trabajando juntos.",
      },
    },
  },
};

// ============================================================================
// 🧪 TESTING (Solo componentes interactivos)
// ============================================================================

export const AccessibilityTest: Story = {
  args: {
    label: "Test Dropdown",
    placeholder: "Seleccionar opción de prueba",
    options: defaultOptions,
    error: "Mensaje de error de prueba",
  },
  render: (args) => (
    <div className="p-6 bg-gray-100 rounded-lg border border-gray-300 dark:bg-gray-800 dark:border-gray-600">
      <Dropdown {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Ahora sí debería encontrar el combobox
    const dropdown = canvas.getByRole("combobox");

    // Test basic accessibility
    await expect(dropdown).toHaveAttribute("aria-invalid", "true");
    await expect(dropdown).toHaveAccessibleName("Test Dropdown");

    // Test interaction
    await userEvent.click(dropdown);

    // Test error message exists
    const errorMessage = canvas.getByText("Mensaje de error de prueba");
    await expect(errorMessage).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pruebas automáticas de accesibilidad e interacción del dropdown.",
      },
    },
  },
};
