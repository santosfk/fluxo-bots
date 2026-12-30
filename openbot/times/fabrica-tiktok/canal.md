# Canal: Fábrica de TikTok / Reels (Time Enxuto 9:16)

Template de time enxuto (apenas 2 bots) focado em produzir animações e lotes de vídeos curtos em formato vertical (TikTok / Reels, 9:16).

## Configuração do canal

- **Nome:** `<SEU_PROJETO>`
- **Título:** `Animações e vídeos curtos 9:16`
- **Seção:** `<SEU_PROJETO>`
- **Líder:** `Roteirista de Vídeos Curtos`
- **Membros:** `Roteirista de Vídeos Curtos`, `Video Maker de Vídeos Curtos`

## Instruções do canal

```text
Time enxuto de produção de vídeos curtos em formato TikTok (9:16) e animações para <SEU_PRODUTO> (<URL_DO_PRODUTO>). Fluxo padrão: o Roteirista cria o gancho (3s iniciais), roteiro e marcações de cenas/texto na tela; o Video Maker gera as animações e a edição final em 9:16.
```

## Fluxo de trabalho

```mermaid
flowchart LR
    U[Briefing ou tema] --> R[Roteirista de Vídeos Curtos<br/>Ganchos 3s + cenas 9:16]
    R -->|JSON / lote de roteiros| VM[Video Maker de Vídeos Curtos<br/>ElevenLabs + Pillow + FFmpeg em paralelo]
    VM --> OUT[Lote de MP4 1080x1920 30fps]
```
