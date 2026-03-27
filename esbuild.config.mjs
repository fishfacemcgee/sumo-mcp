import { build } from 'esbuild'

await build({
  entryPoints: ['./src/index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node22',
  outdir: 'dist',
  format: 'esm',
  banner: { js: '#!/usr/bin/env node' },
  minify: false,
  sourcemap: true,
})
