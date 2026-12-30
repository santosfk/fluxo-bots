# Setup Orca

Esta pasta documenta **5 bots**, **5 subagentes de qualidade**, **2 skills**, **5 rotinas** e as **regras globais** usados no Orca para tocar código, prontos para adaptar a qualquer projeto.

Enquanto o [OpenBot](../openbot/README.md) cuida de conteúdo e marketing, o Orca cuida de engenharia: o bot conversa, decide junto com você e delega; quem programa são os workers.

## Visão geral

```mermaid
flowchart LR
    U[Usuário] --> C[criador: mapa dos bots e novos bots]
    U --> TL[Tech leads: produto, módulo e app]
    U --> J[Criador de jogos: repete até ficar pronto]
    TL --> W[Workers em worktrees isoladas]
    W --> Q[4 revisores: nota acima de 7]
    J --> S[Subagentes]
    S --> Q
    Q --> PR[PR ou entrega local]
```

## Mapa dos bots

Todos rodam no **Claude Code**. O modelo é o padrão da conta (hoje Claude Opus 5.6); subagentes de revisão usam Claude Sonnet.

| Bot | Papel | Programa? | Spec |
| :--- | :--- | :--- | :--- |
| `criador` | Mantém o mapa de todos os bots e ajuda a montar novos | Não | [criador.md](bots/criador.md) |
| `Tech lead de produto` | Bugs e features de um produto; lê o relatório diário de campanha | Delega a workers | [tech-lead-de-produto.md](bots/tech-lead-de-produto.md) |
| `Tech lead de módulo` | Cuida de um produto que vive dentro do repositório de outro | Delega a workers | [tech-lead-de-modulo.md](bots/tech-lead-de-modulo.md) |
| `Tech lead de app` | Features, bugs, qualidade da IA e custos de um app | Delega a workers | [tech-lead-de-app.md](bots/tech-lead-de-app.md) |
| `Jogos` | Transforma uma ideia em jogo web e só para quando os critérios passam | Usa subagentes | [criador-de-jogos.md](bots/criador-de-jogos.md) |

## Do que é feito um bot do Orca

Cada bot é uma pasta própria no computador:

| Arquivo | Para que serve |
| :--- | :--- |
| `SOUL.md` | Quem o bot é, como trabalha e o que nunca faz. É o arquivo que você escreve. |
| `MEMORY.md` | Fatos e decisões duráveis, um por linha, com data. |
| `memory/` | Notas mais longas, diário e fatos substituídos. |
| `skills/` | Skills e scripts que só aquele bot usa. |
| `AGENTS.md`, `CLAUDE.md`, `bot.json` | Gerados pelo Orca. Não edite. |

## Tecnologias

| Camada | O que é usado |
| :--- | :--- |
| Agente | Claude Code, com subagentes em Claude Sonnet |
| Isolamento | Git worktrees criadas pelo Orca, uma por tarefa |
| Orquestração | CLI `orca`: workers, mensagens entre agentes, itens e automações |
| Código e PRs | GitHub pelo `gh` |
| Planejamento | Skill `grill-me` |
| Navegador | Navegador embutido do Orca, para testar telas e ler painéis |
| Dados e serviços | Composio (ex.: Supabase) e servidores MCP (ex.: PostHog) |
| Scripts | Node.js e PowerShell, para o que não precisa de IA |
| Validação no celular | Tailscale, com o firewall liberado só para a tailnet |

## Conteúdo da pasta

- [`bots/`](bots/): uma spec por bot, com o `SOUL.md` pronto para copiar.
- [`global/`](global/): [fluxo de desenvolvimento](global/fluxo-de-desenvolvimento.md) e [regras de operação](global/regras-de-operacao.md).
- [`agentes/`](agentes/README.md): os subagentes de limpeza e revisão.
- [`skills/`](skills/README.md): `grill-me` e `monitor-de-saldo`.
- [`rotinas/`](rotinas/README.md): as automações agendadas.

## Como replicar no seu Orca

1. **Crie o `criador` primeiro** com o `SOUL.md` de [bots/criador.md](bots/criador.md). Depois peça a ele os outros: ele propõe cada bot em um cartão e nada é criado sem o seu aceite.
2. **Copie os subagentes** de [`agentes/`](agentes/README.md) para `~/.claude/agents/` e a skill `grill-me` para `~/.claude/skills/`.
3. **Cole os blocos `markdown`** de [`global/`](global/) e o de [estilo de resposta](../openbot/global/estilo-de-resposta.md) no seu `~/.claude/CLAUDE.md`. Eles valem para os bots e para os workers.
4. **Troque todos os placeholders** `<...>` (ex.: `<SEU_PRODUTO>`, `<CAMINHO_DO_REPO>`, `<PASTA_DE_RELATORIOS>`).
5. **Crie as rotinas** de [`rotinas/`](rotinas/README.md) que fizerem sentido.
