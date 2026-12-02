/** Replay published measurements without loading a plugin or calling a model. */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const publication = '45506e4f33d3a4d0d1d428426cc0a755dc34d98e';

function record(id: string) {
  const path = `evidence/experiments/experiment-${id}.json`;
  return JSON.parse(execFileSync('git', ['show', `${publication}:${path}`], {
    cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
  }));
}

console.log(`Recorded results | Phase 3 research ${publication.slice(0, 7)} | current workflow implementation d97038a`);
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

console.log('\n3. Four matched MAI Code 2 max arms, including the installed workflow:');
const workflow = JSON.parse(readFileSync(new URL('../evidence/experiments/experiment-b6.json', import.meta.url), 'utf8'));
if (workflow.source?.revision !== 'd97038a929f6fd14b6133b67b5a768cb16bf9d52' || workflow.result !== 'COLLECTED') {
  throw new Error('The B6 replay needs the collected record at d97038a');
}
for (const arm of workflow.arms) {
  const { finalChecks, milestonesAdmitted } = arm.summary;
  console.log(`${arm.arm}: ${milestonesAdmitted}/12 milestones, ${finalChecks.passed}/${finalChecks.total} checks`);
}
const installedArm = workflow.arms.find((arm: { arm: string }) => arm.arm === 'opencode-portable-review');
const boundAdvances = installedArm.steps.filter((step: { progression: { hostProofComplete: boolean; durableKernelTransition: boolean } }) =>
  step.progression.hostProofComplete && step.progression.durableKernelTransition).length;
console.log(`Installed OpenCode: ${boundAdvances} bound durable advances; ${workflow.budgetAccounting.portableAdapterPrompts} added submissions, ${(workflow.budgetAccounting.portableAdapterDurationMs / 1000).toFixed(1)} s; host-reported $${workflow.usage.hostReportedCostUsd.toFixed(4)} total`);

console.log('\n4. Same TypeScript task, different router selected by the caller:');
const routing = JSON.parse(readFileSync(new URL('../evidence/experiments/experiment-c-hosted.json', import.meta.url), 'utf8'));
if (routing.source?.revision !== 'b0a5abf74674f351cffaeb40c45011545283d18d' || !routing.ok) {
  throw new Error('The hosted routing replay needs the verified record at b0a5abf');
}
for (const arm of routing.arms) {
  console.log(`${arm.arm}: ${arm.route}, task=${arm.taskResult}`);
}
