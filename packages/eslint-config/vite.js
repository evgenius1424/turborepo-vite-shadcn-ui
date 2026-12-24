import pluginReactRefresh from "eslint-plugin-react-refresh"

import { config as reactConfig } from "./react-internal.js"

/** @type {import("eslint").Linter.Config[]} */
export const viteConfig = [
  ...reactConfig,
  pluginReactRefresh.configs.vite,
  {
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
]
