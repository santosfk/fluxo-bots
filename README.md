# Fluxo de Bots (OpenBot + Orca)

Repositório público com a especificação, organização de times, instruções (`AGENTS.md`), rotinas e skills reutilizáveis usados para tocar múltiplos projetos com **OpenBot** e **Orca**.

## Estrutura do repositório

- **`openbot/`** — Tudo o que roda no **OpenBot** (11 bots divididos em 3 times + 1 bot organizador, canais, rotinas, regra global de estilo de resposta e 7 skills prontas para importar).
- **`orca/`** *(em breve)* — Automações, fluxo de revisão e configurações do **Orca**.

## Como usar no seu OpenBot

1. Abra [openbot/README.md](openbot/README.md) para ver o mapa completo dos times, modelos e níveis de esforço (*effort*).
2. Você pode **criar os bots manualmente** copiando o perfil e o `AGENTS.md` de cada arquivo em `openbot/times/`, ou **apontar um bot do seu OpenBot** para este repositório e pedir para ele recriar o time que você quiser.
3. Importe as skills desejadas a partir de `openbot/skills/` e adapte os placeholders (como `<CAMINHO_DO_REPO>` e `<URL_DO_PRODUTO>`) para os seus projetos.

> Todos os arquivos aqui foram sanitizados: não contêm chaves de API, credenciais, IDs internos ou caminhos pessoais de máquina.
