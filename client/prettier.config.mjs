/** @type {import("prettier").Config} */
const config = {
  // prettier-plugin-tailwindcss must be listed last.
  plugins: [
    "@ianvs/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss",
  ],

  // Import order: react/next, third-party, @/ aliases, then relative.
  importOrder: [
    "^(react|react-dom)(/.*)?$",
    "^next(/.*)?$",
    "<THIRD_PARTY_MODULES>",
    "",
    "^@/(.*)$",
    "",
    "^[./]",
  ],
  importOrderTypeScriptVersion: "5.0.0",

  // Tailwind v4: point the plugin at the CSS entry that holds the theme.
  tailwindStylesheet: "./app/globals.css",
  tailwindFunctions: ["clsx", "cn", "cva"],
};

export default config;
