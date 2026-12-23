import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generatedTypesPath = path.join(rootDir, 'node_modules/.cache/talariaos-openapi/types.gen.ts');
const apiTypesPath = path.join(rootDir, 'src/models/api.d.ts');
const prettierBin = path.join(rootDir, 'node_modules/.bin/prettier');

if (!existsSync(generatedTypesPath)) {
  throw new Error(`Generated types not found at ${generatedTypesPath}`);
}

mkdirSync(path.dirname(apiTypesPath), { recursive: true });
copyFileSync(generatedTypesPath, apiTypesPath);
execFileSync(prettierBin, ['--write', apiTypesPath], { stdio: 'inherit' });
