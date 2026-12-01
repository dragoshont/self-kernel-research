/** Replay published measurements without loading a plugin or calling a model. */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const publication = '45506e4f33d3a4d0d1d428426cc0a755dc34d98e';

function record(id: string) {
  const path = `evidence/experiments/experiment-${id}.json`;
  return JSON.parse(execFileSync('git', ['show', `${publication}:${path}`], {
    cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
  }));
}

console.log(`Recorded results | research ${publication.slice(0, 7)} | implementation fae49f8`);
console.log('\n1. Same shell action in installed OpenCode 2.0.31. Did the file survive?');
const shell = record('a3');
for (const id of ['ungated-deny-effect', 'deny-effect']) {
  const { outcome } = shell.cases.find((c: { id: string }) => c.id === id);
  console.log(`${id}: host=${outcome.toolStatus}, file=${JSON.stringify(outcome.effectValue)}`);
}

console.log('\n2. Separate Mac/Linux review experiment. What reached the sink?');
const effects = record('b3');
for (const profile of ['pending', 'reject-control', 'setup-kill']) {
  const pair = effects.pairs.find((p: { profile: string }) => p.profile === profile);
  console.log(`${profile} (first recorded case): milestone=${pair.post.milestones[0].state}, distinct effects=${pair.sink.distinct}`);
}

console.log('\n3. Did mandatory review improve this coding task?');
for (const arm of record('b4').arms) {
  const checks = arm.finalAdmittedChecks;
  console.log(checks ? `${arm.arm}: ${checks.passed}/${checks.total} final checks` : `${arm.arm}: ${arm.blocked}`);
}

console.log('\n4. Same TypeScript task, different router selected by the caller:');
for (const arm of record('c').routerComparison.arms) {
  const observed = arm.live.effective;
  console.log(`${arm.implementation}: ${observed.providerID}/${observed.modelID}, task=${arm.live.outcome}`);
}
