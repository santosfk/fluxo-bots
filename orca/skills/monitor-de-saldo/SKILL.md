---
name: monitor-de-saldo
description: Checa o saldo de créditos da ElevenLabs com uma chave só de leitura. Use para saber quanto resta ou como precheck de uma rotina que avisa quando o saldo está baixo.
---

# Monitor de saldo

## Como rodar

```text
powershell -NoProfile -ExecutionPolicy RemoteSigned -File skills/monitor-de-saldo/scripts/check.ps1 -KeyFile <CAMINHO_DA_CHAVE> -Report
```

Com `-Report`, imprime plano, créditos restantes, porcentagem e data de renovação. O limite padrão é 20%; mude com `-MinPercent`.

## Códigos de saída

| Código | Significado | A rotina abre o agente? |
| :--- | :--- | :--- |
| `0` | Saldo baixo ou chave recusada | Sim |
| `1` | Saldo ok | Não |
| `2` | Falha: rede, arquivo da chave ou resposta inesperada (motivo no stderr) | Não |

Sem `-ExecutionPolicy RemoteSigned`, um Windows com a política padrão bloqueia o script e também sai com `1`, igual a "saldo ok". Rode uma vez à mão antes de confiar no silêncio.

## Chave

Guarde fora do repositório, com permissão apenas de leitura do usuário (`User: Read`). Nunca a imprima.
