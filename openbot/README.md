# Setup OpenBot

Esta pasta documenta **11 bots**, **3 templates de times (canais)**, **rotinas agendadas**, **regras globais** e **7 skills locais** configurados no OpenBot — prontos para adaptar a qualquer projeto.

## Visão geral

```mermaid
flowchart LR
    U[Usuário] --> C[Criador: modelos, efforts e novos times]
    U --> YT[Time 1: Canal YouTube<br/>Pesquisa, Roteiro/Slides, Edição e Thumbs]
    U --> MK[Time 2: Marketing de Produto<br/>Diretor, Roteiro, Vídeos em Código e Tráfego]
    U --> TT[Time 3: Fábrica de TikTok 9:16<br/>Roteirista + Video Maker em lote]
```

## Mapa de bots, modelos e efforts

**Estratégia de modelos:** priorizar modelos do **Google (Antigravity)** (`Gemini Neon` para tarefas técnicas/criativas e `Gemini Hydrogen` para pesquisa rápida) e usar **Anthropic** (`Claude Sonnet 5.5`) apenas onde há ganho claro (slides HTML animados e roteiros).

| Time (Seção) | Bot | Provider / Modelo | Effort | Papel | Spec |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Admin** | `Criador` | `antigravity` · Gemini Neon | `medium` | Cria times, escolhe modelos/efforts e organiza seções | [bot.md](times/criador/bot.md) |
| **Canal YouTube** | `content researcher` | `antigravity` · Gemini Hydrogen | `medium` | Pesquisa diária de temas com fontes verificadas (rotina 7h) | [content-researcher.md](times/canal-youtube/content-researcher.md) |
| **Canal YouTube** | `roteirista` | `claude` · Claude Sonnet 5.5 | `medium` | Roteiros + apresentações HTML animadas (líder) | [roteirista.md](times/canal-youtube/roteirista.md) |
| **Canal YouTube** | `editor` | `antigravity` · Gemini Neon | `medium` | Edição automática React e Multicam (FFmpeg + Whisper) | [editor.md](times/canal-youtube/editor.md) |
| **Canal YouTube** | `thumbmaker` | `antigravity` · Gemini Neon | `medium` | Thumbnails 16:9 (sempre 3 versões revisadas) | [thumbmaker.md](times/canal-youtube/thumbmaker.md) |
| **Marketing de Produto** | `Diretor de Marketing` | `antigravity` · Gemini Neon | `high` | Estratégia orgânica + paga e rotina semanal (sábado 9h) | [diretor-de-marketing.md](times/marketing-produto/diretor-de-marketing.md) |
| **Marketing de Produto** | `Roteirista` | `antigravity` · Gemini Neon | `medium` | Roteiros orgânicos, historinhas e criativos de ads | [roteirista.md](times/marketing-produto/roteirista.md) |
| **Marketing de Produto** | `video maker` | `antigravity` · Gemini Neon | `high` | Vídeos como código (`fframes` / `HyperFrames`) + ElevenLabs | [video-maker.md](times/marketing-produto/video-maker.md) |
| **Marketing de Produto** | `Gestor de tráfego` | `antigravity` · Gemini Neon | `medium` | Campanhas pagas e análise de métricas | [gestor-de-trafego.md](times/marketing-produto/gestor-de-trafego.md) |
| **Fábrica de TikTok** | `Roteirista de Vídeos Curtos` | `antigravity` · Gemini Neon | `medium` | Ganchos 3s, roteiros e cenas 9:16 (líder) | [roteirista.md](times/fabrica-tiktok/roteirista.md) |
| **Fábrica de TikTok** | `Video Maker de Vídeos Curtos` | `antigravity` · Gemini Neon | `high` | Fábrica em lote de Reels/TikToks 9:16 (Python + Pillow + FFmpeg) | [video-maker.md](times/fabrica-tiktok/video-maker.md) |

## Como replicar no seu OpenBot

1. **Crie o bot `Criador` primeiro** usando [times/criador/bot.md](times/criador/bot.md). Ele mesmo pode criar e organizar os outros bots para você.
2. **Aplique a regra global de objetividade** ([global/estilo-de-resposta.md](global/estilo-de-resposta.md)) no `AGENTS.md` (painel *Instructions*) de cada bot para evitar respostas prolixas.
3. **Crie uma seção na barra lateral por projeto** e agrupe os bots e o canal de cada time na respectiva seção.
4. **Instale as skills** da pasta [skills/](skills/README.md) nos bots correspondentes e substitua os placeholders (`<SEU_PROJETO>`, `<CAMINHO_DO_REPO>`).
5. **Configure as rotinas** indicadas nas specs (ex.: pesquisa diária às 7h e planejamento semanal aos sábados às 9h).
