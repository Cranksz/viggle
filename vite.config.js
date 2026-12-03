import { defineConfig } from 'vite';

export default defineConfig({
  // Keep the engine's worker assets resolvable instead of moving them
  // into Vite's dependency pre-bundle.
  optimizeDeps: { exclude: ['@viggle/splat-engine'] },
  worker: { format: 'es' }
});
