# Canal: Hablase

Time enxuto (apenas 2 bots) focado em produzir animações e vídeos curtos em formato TikTok / Reels (9:16) para o [Hablase](https://hablase.app/).

## Configuração do canal

- **Nome:** `Hablase`
- **Título:** `Animações e vídeos TikTok do Hablase`
- **Seção:** `Hablase`
- **Líder:** `Roteirista Hablase`
- **Membros:** `Roteirista Hablase`, `Video Maker Hablase`

## Instruções do canal

```text
Time enxuto de produção de vídeos curtos em formato TikTok (9:16) e animações para o produto (<URL_DO_PRODUTO>). Fluxo padrão: o Roteirista cria o gancho, roteiro e marcações de cenas/texto na tela; o Video Maker cria as animações e faz a edição final em 9:16.
```

## Fluxo de trabalho

```mermaid
flowchart LR
    U[Briefing ou tema] --> R[Roteirista Hablase<br/>Ganchos 3s + cenas 9:16]
    R -->|JSON / lote de roteiros| VM[Video Maker Hablase<br/>ElevenLabs + Pillow + FFmpeg em paralelo]
    VM --> OUT[Lote de MP4 1080x1920 30fps]
```
