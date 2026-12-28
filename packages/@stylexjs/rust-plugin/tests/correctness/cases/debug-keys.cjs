const H = "import * as stylex from '@stylexjs/stylex';\nconst red = 'red';\nconst other = 'red';\n";

function debugData(compile, body) {
  const r = compile(`${H}export const s = stylex.create({\n${body}\n});\n`, {
    filename: '/app/src/a.js',
    debug: true,
    enableDebugDataProp: true,
    enableDevClassNames: false,
  });
  return r.code.match(/\$\$css: (?:"[^"]*"|true)/g);
}

const bodies = {
  'computed-identifier': "[red]: {color: 'red'},\nblue: {color: 'blue'},",
  'computed-identifier-other-name': "[other]: {color: 'red'},\nblue: {color: 'blue'},",
  'computed-string': "['red']: {color: 'red'},",
  'computed-template': "[`red`]: {color: 'red'},",
  numeric: "1: {color: 'red'},\n[2]: {color: 'blue'},",
  'first-of-two-keys': "a: {color: 'red'},\n['a']: {color: 'blue'},",
};

const cases = {};
for (const [name, body] of Object.entries(bodies)) cases[name] = (compile) => debugData(compile, body);
module.exports = cases;
