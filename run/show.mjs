import { parse, parseFragment, serialize } from '../dist/index.js';
const cases = [
  ["dis", "frag", "<input disabled>"],
  ["disq", "frag", "<input disabled=\"\">"],
  ["empty", "frag", "<div class=\"\"></div>"],
  ["chk", "frag", "<input checked>"],
  ["val", "frag", "<input value=1>"],
];
for (const [name, mode, html] of cases) {
  const tree = mode === 'doc' ? parse(html) : parseFragment(html);
  console.log(name, JSON.stringify(serialize(tree)));
}
