#!/usr/bin/env node

const { removeWatermark } = require('removebanana');
const path = require('path');
const fs = require('fs');

const input = process.argv[2];

function printHelp() {
  console.log('Usage: removebanana <image.png>');
  console.log('');
  console.log('Remove invisible Gemini AI watermarks from images.');
  console.log('Output is saved as watermarkfree-<filename> in the same directory.');
  console.log('');
  console.log('Options:');
  console.log('  -h, --help     Show this help message');
  console.log('  -v, --version  Show version');
  console.log('');
  console.log('Powered by 🍌 RemoveBanana — Free AI Watermark Remover');
  console.log('  GitHub: https://github.com/removebanana/removebanana');
}

if (!input || input === '-h' || input === '--help') {
  printHelp();
  process.exit(0);
}

if (input === '-v' || input === '--version') {
  console.log(require('./package.json').version);
  process.exit(0);
}

const resolved = path.resolve(input);

if (!fs.existsSync(resolved)) {
  console.error(`File not found: ${resolved}`);
  process.exit(1);
}

const dir = path.dirname(resolved);
const base = path.basename(resolved);
const output = path.join(dir, `watermarkfree-${base}`);

(async () => {
  try {
    await removeWatermark(resolved, output);
    console.log(`Saved: ${output}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
