# Fluxo de Bots (OpenBot + Orca)

Repositório público com a especificação, organização de times, instruções (`AGENTS.md`), rotinas e skills reutilizáveis usados para tocar múltiplos projetos com **OpenBot** e **Orca**.

## Estrutura do repositório

- **`openbot/`** — Tudo o que roda no **OpenBot** (11 bots divididos em 3 times + 1 bot organizador, canais, rotinas, regra global de estilo de resposta e 7 skills prontas para importar).
- **`orca/`** — Tudo o que roda no **Orca** (5 bots, 5 subagentes de limpeza e revisão, 5 rotinas, fluxo de desenvolvimento e 2 skills).

## Como usar no seu OpenBot

1. Abra [openbot/README.md](openbot/README.md) para ver o mapa completo dos times, modelos e níveis de esforço (*effort*).
2. Você pode **criar os bots manualmente** copiando o perfil e o `AGENTS.md` de cada arquivo em `openbot/times/`, ou **apontar um bot do seu OpenBot** para este repositório e pedir para ele recriar o time que você quiser.
3. Importe as skills desejadas a partir de `openbot/skills/` e adapte os placeholders (como `<CAMINHO_DO_REPO>` e `<URL_DO_PRODUTO>`) para os seus projetos.

## Como usar no seu Orca

Abra [orca/README.md](orca/README.md), crie o bot `criador` primeiro e peça a ele os outros. Copie os subagentes e a skill `grill-me` para o seu `~/.claude/` e troque os placeholders.

> Todos os arquivos aqui foram sanitizados: não contêm chaves de API, credenciais, IDs internos ou caminhos pessoais de máquina.
