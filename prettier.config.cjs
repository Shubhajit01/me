/** @type {import('prettier').Options} */
module.exports = {
  plugins: [
    require("prettier-plugin-tailwindcss"),
    require.resolve("prettier-plugin-astro"),
  ],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
  singleQuote: false,
  jsxSingleQuote: false,
  semi: true,
  trailingComma: "all",
  astroAllowShorthand: false,
};
