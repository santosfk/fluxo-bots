import assert from 'node:assert/strict';
import { test } from 'node:test';
import { agentKeepReason, screenKeepReason } from './regras.mjs';

const NOW = 1_800_000_000_000;
const hoursAgo = (hours) => NOW - hours * 3_600_000;
const doneAgent = (overrides = {}) => ({
  paneKey: 'a',
  state: 'done',
  updatedAt: hoursAgo(5),
  ...overrides,
});
const reasonFor = (agent, others = []) => agentKeepReason(agent, [agent, ...others], NOW);

test('libera agente concluído e parado há mais de 4h', () => {
  assert.equal(reasonFor(doneAgent()), null);
});

test('mantém terminal sem agente', () => {
  assert.match(agentKeepReason(undefined, [], NOW), /sem agente/);
});

test('mantém agente ou agente principal em andamento', () => {
  assert.match(reasonFor(doneAgent({ state: 'working' })), /"working"/);
  assert.match(reasonFor(doneAgent({ mainAgent: { state: 'working' } })), /"working"/);
});

test('mantém quem tem agente filho em andamento', () => {
  const child = { paneKey: 'b', parentPaneKey: 'a', state: 'working' };
  assert.match(reasonFor(doneAgent(), [child]), /filho/);
});

test('mantém sessão recente ou sem horário de atividade', () => {
  assert.match(reasonFor(doneAgent({ updatedAt: hoursAgo(1) })), /menos de 4h/);
  assert.match(reasonFor(doneAgent({ updatedAt: undefined })), /sem horário/);
});

test('avalia o rodapé da tela', () => {
  assert.equal(screenKeepReason('screen', ['pronto']), null);
  assert.match(screenKeepReason('screen', ['2 background tasks']), /em andamento/);
  assert.match(screenKeepReason('screen', []), /ler a tela/);
  assert.match(screenKeepReason('scrollback', ['pronto']), /ler a tela/);
});
