/** Remove dist/go HTML stubs — checkout hops are 302 via Worker, _redirects, and dev middleware. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const goDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'go');
if (fs.existsSync(goDir)) {
  fs.rmSync(goDir, { recursive: true, force: true });
  console.log('Removed dist/go HTML bridge (302-only checkout hops).');
}