const { copyFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const src = 'node_modules/three/examples/jsm/libs/draco/gltf';
const output = 'public/draco';

mkdirSync(output, { recursive: true });
for (const file of ['draco_decoder.wasm', 'draco_wasm_wrapper.js']) {
  copyFileSync(join(src, file), join(output, file));
}
