import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: 'http://localhost:3000/docs-json',
  output: {
    path: 'node_modules/.cache/talariaos-openapi',
    entryFile: false
  },
  plugins: ['@hey-api/typescript']
});
