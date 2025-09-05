import type { Preview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import { useEffect } from "storybook/preview-api";

import "../src/styles/globals.css";

const preview: Preview = {
  decorators: [
    withThemeByClassName({
      themes: {
        light: "",
        dark: "dark",
      },
      defaultTheme: "light",
    }),
    // Decorator para sincronizar el background
    (storyFn, context) => {
      const theme = context.globals.theme || "light";

      useEffect(() => {
        const canvas = document.querySelector(".sb-show-main") as HTMLElement;
        if (canvas) {
          canvas.style.backgroundColor =
            theme === "dark" ? "#0F0F0F" : "#FAFAFA";
        }
      }, [theme]);

      return storyFn();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
