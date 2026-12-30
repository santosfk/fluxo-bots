export const MIN_IDLE_HOURS = 4;

const MS_PER_HOUR = 3_600_000;
const FOOTER_LINES = 8;

const BUSY_PATTERNS = [
  /\/goal active/i,
  /\/loop\b/i,
  /\b\d+ (background )?(shells?|tasks?|monitors?|agents?)\b/i,
  /still running/i,
  /↓ to manage/i,
  /esc to interrupt/i,
  /waiting for/i,
];

const pendingState = (agent) =>
  [agent.state, agent.mainAgent?.state ?? 'done'].find((state) => state !== 'done');

export function idleHours(agent, now = Date.now()) {
  const lastActivity = Math.max(agent.updatedAt ?? 0, agent.stateStartedAt ?? 0);
  return lastActivity > 0 ? (now - lastActivity) / MS_PER_HOUR : null;
}

export function agentKeepReason(agent, allAgents, now = Date.now()) {
  if (!agent) return 'sem agente com estado conhecido (servidor, shell ou terminal manual)';
  const pending = pendingState(agent);
  if (pending) return `agente em estado "${pending}"`;
  if (allAgents.some((other) => other.parentPaneKey === agent.paneKey && other.state !== 'done')) {
    return 'tem agente filho em andamento';
  }
  const idle = idleHours(agent, now);
  if (idle === null) return 'sem horário da última atividade';
  if (idle < MIN_IDLE_HOURS) return `parada há menos de ${MIN_IDLE_HOURS}h`;
  return null;
}

export function screenKeepReason(source, lines) {
  if (source !== 'screen' || lines.length === 0) return 'não foi possível ler a tela';
  const busyLine = lines
    .slice(-FOOTER_LINES)
    .find((line) => BUSY_PATTERNS.some((pattern) => pattern.test(line)));
  return busyLine ? `trabalho em andamento na tela: ${busyLine.trim()}` : null;
}
