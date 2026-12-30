# Subagentes de qualidade

Cinco subagentes do Claude Code, todos em Claude Sonnet. Copie os arquivos para `~/.claude/agents/`.

| Subagente | O que faz | Edita arquivos? |
| :--- | :--- | :--- |
| [`comment-cleaner`](comment-cleaner.md) | Remove comentários desnecessários do que a tarefa alterou | Sim, só comentários |
| [`security-reviewer`](security-reviewer.md) | Autorização, validação de entrada, segredos e exposição de dados | Não |
| [`standards-reviewer`](standards-reviewer.md) | Compara com arquivos equivalentes do projeto e as regras escritas | Não |
| [`clean-code-reviewer`](clean-code-reviewer.md) | Nomes, responsabilidade única, duplicação e tratamento de erros | Não |
| [`scalability-reviewer`](scalability-reviewer.md) | Banco, rede, concorrência, memória e custo | Não |

Os quatro revisores rodam em paralelo sobre o mesmo diff e devolvem nota de 0 a 10 com achados. A PR só abre com todas acima de 7. Veja o [fluxo completo](../global/fluxo-de-desenvolvimento.md).
