// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { fonts } from './src/config/fonts.ts';

/** @param {{ name: string; weights: [string, ...string[]] }} font @param {`--${string}`} cssVariable */
const font = ({ name, weights }, cssVariable) => ({
  provider: fontProviders.fontsource(),
  name,
  cssVariable,
  weights,
  /** @type {['normal']} */
  styles: ['normal'],
  /** @type {['latin']} */
  subsets: ['latin'],
  fallbacks: ['system-ui', 'sans-serif'],
});

export default defineConfig({
  // TODO: confirmar el dominio definitivo antes de publicar
  site: 'https://reformaseconomicascordoba.com',
  trailingSlash: 'always',
  integrations: [icon(), sitemap({ filter: (page) => !page.includes('/propuesta/') })],
  vite: { plugins: [tailwindcss()] },
  // Los nombres de las fuentes se eligen en src/config/fonts.ts
  fonts: [font(fonts.title, '--font-title'), font(fonts.body, '--font-body')],
});
