import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { agentKeepReason, idleHours, screenKeepReason } from './regras.mjs';

const HISTORY = join(dirname(fileURLToPath(import.meta.url)), 'historico.md');
const ORCA_TIMEOUT_MS = 30_000;
const MAX_OUTPUT_BYTES = 64 * 1024 * 1024;
const PROMPT_CHARS = 300;
const MESSAGE_CHARS = 1500;
const SCREEN_LINES = 30;

function orca(...args) {
  const output = execFileSync('orca', [...args, '--json'], {
    encoding: 'utf8',
    maxBuffer: MAX_OUTPUT_BYTES,
    timeout: ORCA_TIMEOUT_MS,
  });
  const response = JSON.parse(output);
  if (!response.ok) throw new Error(`orca ${args.join(' ')}: ${JSON.stringify(response.error)}`);
  if (response.result.truncated) throw new Error(`orca ${args.join(' ')}: lista incompleta`);
  return response.result;
}

function loadSessions() {
  const { worktrees } = orca('worktree', 'ps');
  const { terminals } = orca('terminal', 'list');
  return { terminals, agents: worktrees.flatMap((worktree) => worktree.agents ?? []) };
}

function readScreen(handle) {
  const { terminal } = orca('terminal', 'read', '--terminal', handle, '--screen');
  const lines = (terminal.tail ?? []).filter((line) => line.trim() !== '');
  return { source: terminal.source, draft: terminal.draft ?? null, lines };
}

function evaluate(terminal, agents) {
  const paneKeys = [`${terminal.tabId}:${terminal.leafId}`, terminal.recordedPaneKey];
  const agent = agents.find((candidate) => paneKeys.includes(candidate.paneKey));
  const session = {
    handle: terminal.handle,
    title: agent?.conversationName || terminal.title || 'sem título',
    worktree: terminal.worktreePath,
  };
  if (terminal.handle === process.env.ORCA_TERMINAL_HANDLE) return { ...session, reason: 'sessão atual' };

  const agentReason = agentKeepReason(agent, agents);
  if (agentReason) return { ...session, reason: agentReason };

  const screen = readScreen(terminal.handle);
  const screenReason = screenKeepReason(screen.source, screen.lines);
  if (screenReason) return { ...session, reason: screenReason };

  return {
    ...session,
    idleHours: Number(idleHours(agent).toFixed(1)),
    draft: screen.draft,
    lastPrompt: String(agent.prompt ?? '').slice(0, PROMPT_CHARS),
    lastAssistantMessage: String(agent.lastAssistantMessage ?? '').slice(-MESSAGE_CHARS),
    screenTail: screen.lines.slice(-SCREEN_LINES),
  };
}

function listSessions() {
  const { terminals, agents } = loadSessions();
  const sessions = terminals.map((terminal) => evaluate(terminal, agents));
  return {
    candidates: sessions.filter((session) => !session.reason),
    kept: sessions.filter((session) => session.reason),
  };
}

function recordClosed({ title, worktree }) {
  if (!existsSync(HISTORY)) {
    appendFileSync(
      HISTORY,
      '# Sessões fechadas pela rotina\n\nPara retomar: abra a pasta e rode `claude --resume`.\n\n',
    );
  }
  appendFileSync(HISTORY, `- ${new Date().toLocaleString('pt-BR')} | ${title} | ${worktree}\n`);
}

function closeSession(handle) {
  // Recarrega a cada fechamento: o usuário pode ter voltado à sessão depois da listagem.
  const { terminals, agents } = loadSessions();
  const terminal = terminals.find((candidate) => candidate.handle === handle);
  const session = terminal ? evaluate(terminal, agents) : { reason: 'terminal não encontrado' };
  if (session.reason) return `mantida  ${handle}: ${session.reason}`;

  orca('terminal', 'close', '--terminal', handle);
  recordClosed(session);
  return `fechada  ${handle}: ${session.title}`;
}

const [flag, ...handles] = process.argv.slice(2);

if (flag === undefined) {
  console.log(JSON.stringify(listSessions(), null, 2));
} else if (flag === '--close' && handles.length > 0) {
  for (const handle of handles) console.log(closeSession(handle));
} else {
  console.error('uso: node sessoes.mjs [--close <handle>...]');
  process.exit(2);
}
