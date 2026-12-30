# Setup OpenBot

Esta pasta documenta todos os **11 bots**, **3 canais**, **rotinas agendadas**, **regras globais** e **7 skills locais** configurados no OpenBot.

## Visão geral

```mermaid
flowchart LR
    U[Usuário] --> C[Criador: modelos, efforts e novos times]
    U --> G[Canal Guizadas: YouTube Tech + React]
    U --> D[Canal Dorinha Marketing: conteúdo + vídeos em código]
    U --> H[Canal Hablase: fábrica de TikTok 9:16]
```

## Mapa de bots, modelos e efforts

**Estratégia de modelos:** priorizar modelos do **Google (Antigravity)** — `Gemini Neon` para tarefas técnicas/criativas e `Gemini Hydrogen` para pesquisa rápida — usando **Anthropic** (`Claude Sonnet 5.5`) apenas onde há ganho claro (slides HTML animados e roteiros do canal de tecnologia).

| Seção | Bot | Provider / Modelo | Effort | Papel | Spec |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sem seção** | `Criador` | `antigravity` · Gemini Neon | `medium` | Cria times, escolhe modelos/efforts e organiza seções | [bot.md](times/criador/bot.md) |
| **Guizadas** | `content researcher` | `antigravity` · Gemini Hydrogen | `medium` | Pesquisa diária de temas de tech (rotina 7h) | [content-researcher.md](times/guizadas/content-researcher.md) |
| **Guizadas** | `roteirista` | `claude` · Claude Sonnet 5.5 | `medium` | Roteiros + apresentações HTML animadas (líder) | [roteirista.md](times/guizadas/roteirista.md) |
| **Guizadas** | `editor` | `antigravity` · Gemini Neon | `medium` | Edição automática React e Multicam (FFmpeg + Whisper) | [editor.md](times/guizadas/editor.md) |
| **Guizadas** | `thumbmaker` | `antigravity` · Gemini Neon | `medium` | Thumbnails 16:9 (sempre 3 versões) | [thumbmaker.md](times/guizadas/thumbmaker.md) |
| **Dorinha** | `Diretor de Marketing` | `antigravity` · Gemini Neon | `high` | Estratégia orgânica + paga e rotina semanal (sábado 9h) | [diretor-de-marketing.md](times/dorinha/diretor-de-marketing.md) |
| **Dorinha** | `Roteirista` | `antigravity` · Gemini Neon | `medium` | Roteiros orgânicos, historinhas e criativos de ads | [roteirista.md](times/dorinha/roteirista.md) |
| **Dorinha** | `video maker` | `antigravity` · Gemini Neon | `high` | Vídeos como código (`fframes` / `HyperFrames`) + ElevenLabs | [video-maker.md](times/dorinha/video-maker.md) |
| **Dorinha** | `Gestor de tráfego` | `antigravity` · Gemini Neon | `medium` | Campanhas pagas e análise de métricas (líder) | [gestor-de-trafego.md](times/dorinha/gestor-de-trafego.md) |
| **Hablase** | `Roteirista Hablase` | `antigravity` · Gemini Neon | `medium` | Ganchos 3s, roteiros e cenas para TikTok 9:16 (líder) | [roteirista.md](times/hablase/roteirista.md) |
| **Hablase** | `Video Maker Hablase` | `antigravity` · Gemini Neon | `high` | Fábrica em lote de Reels/TikToks 9:16 (Python + Pillow + FFmpeg) | [video-maker.md](times/hablase/video-maker.md) |

## Como replicar no seu OpenBot

1. **Crie o bot `Criador` primeiro** usando [times/criador/bot.md](times/criador/bot.md). Ele mesmo pode criar e organizar os outros bots para você.
2. **Aplique a regra global de objetividade** ([global/estilo-de-resposta.md](global/estilo-de-resposta.md)) no `AGENTS.md` (painel *Instructions*) de cada bot para evitar respostas prolixas.
3. **Crie as seções na barra lateral** (`Guizadas`, `Dorinha`, `Hablase` — ou com os nomes dos seus projetos) e agrupe os bots e o canal de cada time na sua seção.
4. **Instale as skills** da pasta [skills/](skills/README.md) nos bots correspondentes e ajuste os caminhos locais (`<CAMINHO_DO_REPO>`).
5. **Configure as rotinas** indicadas nas specs (ex.: pesquisa diária às 7h e planejamento semanal aos sábados às 9h).
