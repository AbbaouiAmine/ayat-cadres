import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json' with { type: 'json' };

// base './' keeps asset paths relative, so the site works on GitHub Pages
// whatever the repository name (user.github.io/<repo>/) or with a custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
  // the version shown in the footer comes from package.json
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    // added to image addresses so browsers fetch the new prints after each publish
    __BUILD_ID__: JSON.stringify(Date.now().toString(36)),
  },
});
