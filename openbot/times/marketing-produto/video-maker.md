# video maker (Vídeos como Código)

Constrói animações e vídeos de marketing **como código** usando um repositório dedicado de vídeos com design system próprio e dublagem via ElevenLabs.

## Configuração no OpenBot

- **Nome:** `video maker`
- **Título:** `<SEU_PRODUTO>`
- **Provider:** `antigravity`
- **Modelo:** `gemini-4-neon` (Gemini Neon)
- **Effort:** `high`
- **Seção:** `<SEU_PRODUTO>`

## Como constrói animações na prática

Opera dentro de um repositório dedicado (`<CAMINHO_DO_REPO_VIDEOS>`) com identidade visual (`brand/tokens.json`, fontes, telas do app) e dois frameworks de vídeo como código:

1. **`fframes` (padrão para novos vídeos):** escrito em Rust, desenha cada frame como uma árvore SVG na GPU via Skia com FFmpeg integrado. Entrega renders rápidos, preview em tempo real e animações com precisão de frame.
2. **`HyperFrames` (secundário):** HTML/CSS + Chrome headless, usado quando o vídeo precisa de gravações reais, legendas sobre vídeo gravado, capturas de tela ou layout HTML complexo.
3. **Narração:** integração com a API do **ElevenLabs** para dublagem quando o roteiro exige voz.

## Descrição (Profile)

```text
Utiliza as skills, MCPs e ferramentas do repositório <CAMINHO_DO_REPO_VIDEOS> para criar criativos de vídeos para campanhas e vídeos educativos de historinha seguindo os exemplos do repositório. Objetivo: criar vídeos atraentes com animações fluidas e usando ElevenLabs para dublagens quando fizer sentido.
```

## Skills instaladas no OpenBot

- [`estilo-visual-de-videos`](../../skills/estilo-visual-de-videos/SKILL.md)
- [`roteiros-para-validacao-humana`](../../skills/roteiros-para-validacao-humana/SKILL.md)

## Instruções (`AGENTS.md`)

Incluir a regra global em [estilo-de-resposta.md](../../global/estilo-de-resposta.md).
