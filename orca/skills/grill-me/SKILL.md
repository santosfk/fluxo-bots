---
name: grill-me
description: Questionamento direto das decisões principais antes de construir algo novo (feature, fluxo, refatoração, integração, tela). Use sempre que o usuário pedir algo novo para implementar, antes de escrever código, e quando ele disser "grill", "me questiona" ou "grill-me". Não use para perguntas, typos, ajustes de uma linha ou tarefas cujo caminho já está decidido.
---

# grill-me (versão direta)

Objetivo: fechar só as decisões que mudam o que vai ser construído, sem interrogatório longo.

## Antes de perguntar

1. Leia o pedido, o código e a documentação relevantes. Nunca pergunte o que o codebase, a issue ou a conversa já respondem.
2. Liste internamente as decisões em aberto e fique só com as que, se erradas, custam retrabalho: escopo (o que entra e o que fica de fora), comportamento e regras de negócio, dados e contratos (schema, API, migração), segurança e permissões, critérios de aceite, rollout (feature flag, compatibilidade).
3. Descarte o que tem padrão óbvio no projeto: decida você e cite na proposta.

## Como perguntar

- Use `AskUserQuestion` com no máximo 4 perguntas por rodada e no máximo 2 rodadas.
- Cada pergunta traz a sua recomendação como primeira opção, marcada "(Recomendado)", com o motivo em uma linha.
- Perguntas autocontidas: diga em poucas palavras o que você encontrou que motiva a dúvida.
- Se só sobrou uma decisão relevante, faça só uma pergunta. Se nenhuma, pule direto para o plano.

## Fechamento

Responda com um plano curto:

- **Decisões:** cada decisão fechada, em uma linha.
- **Fora do escopo:** o que não será feito.
- **Critérios de aceite:** como saber que está pronto.
- **Riscos:** só os reais, com a mitigação.

Depois do plano, siga para a implementação sem pedir nova confirmação, a menos que o usuário tenha pedido para revisar o plano antes.
