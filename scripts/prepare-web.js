const fs = require('node:fs');
const path = require('node:path');

const output = path.join(__dirname, '..', 'www');
fs.mkdirSync(output, { recursive: true });
for (const file of ['index.html', 'manifest.json']) {
  fs.copyFileSync(path.join(__dirname, '..', file), path.join(output, file));
}
console.log('Web assets copied to www/');
