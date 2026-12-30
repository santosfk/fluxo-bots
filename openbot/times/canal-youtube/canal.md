# Canal: Time de YouTube (Tecnologia e React)

Esteira completa de produção para um canal de YouTube: pesquisa de pauta, roteiro + slides HTML animados, edição de vídeo (React ou Multicam) e criação de thumbnails.

## Configuração do canal

- **Nome:** `<SEU_CANAL>`
- **Título:** `Produção de conteúdo do canal`
- **Seção:** `<SEU_CANAL>`
- **Líder:** `roteirista`
- **Membros:** `content researcher`, `roteirista`, `editor`, `thumbmaker`

## Instruções do canal

```text
Canal focado em comentar acontecimentos do mundo de tecnologia e IA. Aqui rodamos toda a esteira de produção: pesquisa de temas, roteiro/slides, edição de vídeo e criação de thumbnails.
```

## Fluxo de trabalho

```mermaid
flowchart LR
    A[content researcher<br/>Rotina diária 7h] -->|3 temas verificados| U[Usuário escolhe o tema]
    U --> B[roteirista<br/>Texto corrido + slides HTML]
    B --> U2[Usuário grava tela + câmera]
    U2 --> C[editor<br/>Multicam ou React]
    U2 --> D[thumbmaker<br/>3 versões de capa 16:9]
```
