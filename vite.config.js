import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // CommonJS-only packages must be bundled for the pre-render (SSR) build, otherwise their default export is an object.
  ssr: { noExternal: ['react-countup', 'countup.js'] },
});
