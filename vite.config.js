import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the site works on GitHub Pages
// whatever the repository name (user.github.io/<repo>/) or with a custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
});
