# Rotinas do Orca

Automações agendadas. Cada uma abre um agente com um prompt pronto; as que pertencem a um bot respondem no chat dele.

| Rotina | Quando | Bot | Altera algo? |
| :--- | :--- | :--- | :--- |
| [Relatório diário de campanha](#relatório-diário-de-campanha) | Todo dia, 8h | Nenhum (lido pelo tech lead de produto) | Não |
| [Saldo de serviço pago](#saldo-de-serviço-pago) | Todo dia, 9h | Tech lead de app | Não |
| [Limpeza de sessões](#limpeza-de-sessões) | Todo dia, 9h, 14h e 19h | Nenhum | Fecha sessões concluídas |
| [Qualidade semanal da IA](#qualidade-semanal-da-ia) | Segunda, 9h | Tech lead de app | Não, só propõe |
| [Conteúdo para aprovar](#conteúdo-para-aprovar) | Segunda, 9h | Tech lead de app | Não |

Para criar, peça ao bot ou use `orca automations create` (veja `--help`).

## Princípios

- **Script antes de IA:** se um script responde, ele decide se o agente precisa rodar (precheck).
- **Silêncio é resultado:** sem novidade, a rotina não manda mensagem.
- **Instrução em arquivo:** rotinas longas apontam para um `ROTINA.md`, fácil de revisar e versionar.
- **Acesso mínimo:** use contas e credenciais só de leitura para anúncios, analytics e banco. "Só leitura" no prompt não é proteção.
- **Teto de custo:** rotina que chama IA paga recebe limite por execução.

## Relatório diário de campanha

Lê a plataforma de anúncios pelo navegador do Orca e o analytics do produto por MCP (ex.: PostHog). Monta o funil de impressão a assinatura, aponta onde mais se perde e sugere no máximo 5 ações com o número que sustenta cada uma. Salva um arquivo por dia.

```text
Leia e siga à risca as instruções em <PASTA_DE_RELATORIOS>/ROTINA.md (relatório diário da campanha + funil no analytics). Só leitura: não altere nada na plataforma de anúncios, no analytics nem no código.
```

## Saldo de serviço pago

O precheck é o script da skill [`monitor-de-saldo`](../skills/monitor-de-saldo/SKILL.md). Com saldo ok, o agente nem é aberto.

Precheck:

```text
powershell -NoProfile -ExecutionPolicy RemoteSigned -File <PASTA_DO_BOT>/skills/monitor-de-saldo/scripts/check.ps1 -KeyFile <CAMINHO_DA_CHAVE>
```

Prompt:

```text
O saldo do serviço caiu abaixo do limite configurado (o precheck só deixa rodar nesse caso, ou se a chave foi recusada). Rode a skill monitor-de-saldo com -Report, sem imprimir a chave, e diga ao dono em uma ou duas frases quanto resta, a porcentagem e a data de renovação. Se a chave foi recusada, diga que ela precisa ser recriada.
```

## Limpeza de sessões

Fecha sessões de agente concluídas e paradas há 4 horas ou mais. O script filtra os candidatos; o agente lê a última mensagem de cada um e mantém o que ainda espera resposta. Tudo que fecha vai para um `historico.md` local, com a instrução para retomar.

Para testar as regras: `node --test regras.test.mjs`.

**Como instalar:** copie a pasta [`limpeza-de-sessoes/`](limpeza-de-sessoes/) para fora deste repositório e troque `<PASTA_DA_ROTINA>` pelo caminho dela. Crie só se você autoriza o fechamento automático: a rotina vale para todos os projetos, e o agente lê o fim da tela das outras sessões.

```text
Leia e siga à risca as instruções em <PASTA_DA_ROTINA>/ROTINA.md. Feche somente pelo script indicado lá e não altere mais nada.
```

## Qualidade semanal da IA

Um worker avalia uma amostra de conversas, compara com a semana anterior e propõe mudanças de prompt. O bot só chama o dono se houver proposta.

```text
Inicie um worker que rode a avaliação semanal de qualidade com teto de custo, compare as notas com a semana anterior e proponha no máximo 2 mudanças de prompt com o ganho esperado, sem abrir PR nem mudar nada em produção. Nunca imprima conversas reais nem segredos; use só amostras de quem deu consentimento. Se houver proposta, pergunte ao dono se aplica. Se nada mudou de forma relevante, só registre no item. Ao final, remova a worktree do worker.
```

## Conteúdo para aprovar

Consulta no banco o que está pendente de aprovação e avisa com a quantidade, os títulos e o link do painel. Se a geração falhou, manda um worker investigar. Se está tudo aprovado, fica em silêncio.

```text
Confira os conteúdos da semana pendentes de aprovação. Se houver, avise o dono com a quantidade, os títulos e o link <URL_DO_PAINEL>. Se não houver e a última geração falhou, diga o erro em uma linha e mande um worker investigar. Se está tudo certo, responda só NO_REPLY.
```
