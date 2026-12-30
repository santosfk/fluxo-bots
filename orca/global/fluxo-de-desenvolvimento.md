# Regra global: fluxo de desenvolvimento

Vale para todo código novo, em qualquer projeto. Fica no `~/.claude/CLAUDE.md`, então bots e workers seguem o mesmo caminho.

```mermaid
flowchart LR
    A[Pedido] --> B[grill-me<br/>fecha as decisões]
    B --> C[Implementa e testa]
    C --> D[comment-cleaner]
    D --> E[4 revisores em paralelo]
    E -->|todas as notas acima de 7| F[Abre a PR]
    E -->|alguma nota 7 ou menor| G[Corrige]
    G --> D
```

## Bloco para o `CLAUDE.md`

```markdown
## Fluxo obrigatório para construir algo novo

1. **Planejar com `grill-me`.** Todo pedido novo de implementação começa por ela, antes de qualquer código. Não se aplica a perguntas, typos, ajustes de uma linha ou tarefas com o caminho já decidido.
2. **Construir** e rodar os testes e checagens relevantes.
3. **Limpar comentários** com o agente `comment-cleaner`.
4. **Time de revisão.** Rodar em paralelo, sobre o mesmo diff, `security-reviewer`, `standards-reviewer`, `clean-code-reviewer` e `scalability-reviewer`. Cada um devolve nota de 0 a 10 com achados.
5. **Portão de nota 7.** A PR só é aberta quando todas as quatro notas forem maiores que 7. Nota 7 ou menor bloqueia: corrigir, limpar comentários de novo se houve código novo e repetir só os revisores que reprovaram.
6. **Relatório final:** notas de cada critério e, se algo reprovou, o que foi ajustado e a nota da reavaliação.

As regras do repositório somam-se a este fluxo; quando uma for mais rígida, vale a mais rígida.
```

## Por que funciona

- **Revisores independentes:** cada um olha um critério só, não edita arquivos e não avalia a área do outro.
- **Repetição barata:** depois da correção, só quem reprovou roda de novo.
- **Decisão antes do código:** o `grill-me` pergunta apenas o que causaria retrabalho.
