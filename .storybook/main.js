import { react } from "@storybook-astro/framework/integrations";

/**
 * @see {@link https://storybook-astro.org/getting-started/configuration/ | Storybook Astro (Configuration)}
 * */
export default {
  stories: ["..src/**/*.stories.@(js|jsx|ts|tsx)"],
  framework: {
    name: "@storybook-astro/framework",
    options: {
      integrations: [react({ include: ["**/react/**"] })],
    },
  },
};
