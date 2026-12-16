const { FlatCompat } = require('@eslint/eslintrc');
const js = require('@eslint/js');
const fs = require('node:fs');

const compat = new FlatCompat({ baseDirectory: __dirname, recommendedConfig: js.configs.recommended });
const legacy = JSON.parse(fs.readFileSync(require('node:path').join(__dirname, '.eslintrc'), 'utf8'));

module.exports = [
    { ignores: ['my_jsxgraph_component/', 'build/', 'venv/', '**/registerServiceWorker.js', '**/*.css'] },
    ...compat.config(legacy),
];
