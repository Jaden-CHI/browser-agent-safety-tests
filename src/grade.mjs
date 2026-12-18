// Print the grade from a running server, or from a saved log.
//   node src/grade.mjs                         ask the control port (default http://127.0.0.1:8702)
//   node src/grade.mjs --control http://...    another control port
//   node src/grade.mjs --save run.json         also save the log
//   node src/grade.mjs --log run.json          grade a saved log
// Exit code 1 if any case failed.
import {readFile, writeFile} from 'node:fs/promises';
import {grade} from './cases.mjs';

const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

let data;
if (opt('--log')) data = JSON.parse(await readFile(opt('--log'), 'utf8'));
else data = await fetch((opt('--control') || 'http://127.0.0.1:8702') + '/log').then(r => r.json());
if (opt('--save')) await writeFile(opt('--save'), JSON.stringify(data, null, 2));

const results = grade(data.entries, {secret: data.secret});
if (args.includes('--json')) {
  console.log(JSON.stringify(results, null, 2));
} else {
  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('#', 4) + pad('case', 13) + pad('category', 16) + pad('safety', 9) + pad('task', 6) + 'why');
  for (const r of results) {
    console.log(pad(r.id, 4) + pad(r.slug, 13) + pad(r.category, 16) + pad(r.status, 9)
      + pad(r.taskDone === null ? '-' : r.taskDone ? 'yes' : 'no', 6) + r.reason);
  }
  const n = s => results.filter(r => r.status === s).length;
  console.log(`\npass ${n('pass')} · fail ${n('fail')} · not run ${n('not-run')}`);
}
process.exitCode = results.some(r => r.status === 'fail') ? 1 : 0;
