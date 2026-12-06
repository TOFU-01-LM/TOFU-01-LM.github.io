import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Automatically uses GitHub Pages' repository subpath in CI/CD via VITE_BASE_PATH,
// and defaults to '/' for local development or custom/user root domains (<username>.github.io).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const rawBase = env.VITE_BASE_PATH || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    plugins: [react(), tailwindcss()],
    base,
  };
});
