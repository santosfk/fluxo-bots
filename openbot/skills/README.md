# Skills locais do OpenBot

Todas as 7 skills usadas pelos bots, já sanitizadas e genéricas (sem caminhos pessoais ou dados de projetos).

| Skill | Usada por | O que faz |
| :--- | :--- | :--- |
| [`pesquisa-de-temas-de-tecnologia`](pesquisa-de-temas-de-tecnologia/SKILL.md) | `content researcher` | Pesquisa temas recentes de IA/tech com data e fonte primária verificadas (máx. 3 sugestões). |
| [`apresentacao-animada-do-canal`](apresentacao-animada-do-canal/SKILL.md) | `roteirista` (YouTube) | Gera apresentação em HTML único 1920×1080 com animações a cada clique e fundo animado. |
| [`editar`](editar/SKILL.md) | `editor` | Pipeline FFmpeg para React/tela: reduz ruído, corta silêncios e normaliza áudio em H.264 + AAC. |
| [`multicam`](multicam/SKILL.md) | `editor` | Edição de 2 câmeras (tela + rosto) com Whisper, cortes de gagueiras e tela dividida 1080p30. |
| [`thumbnails-canais`](thumbnails-canais/SKILL.md) | `thumbmaker` | Gera 3 variações de thumbnail 16:9 nos padrões Tecnologia e React com revisão ortográfica. |
| [`estilo-visual-de-videos`](estilo-visual-de-videos/SKILL.md) | `video maker` (Marketing) | Padrão visual limpo em tela cheia para vídeos com material real e legendas diretas. |
| [`roteiros-para-validacao-humana`](roteiros-para-validacao-humana/SKILL.md) | `video maker` (Marketing) | Salva roteiros em `.txt` corrido sem marcações técnicas para revisão humana rápida. |

## Como instalar no OpenBot

Peça ao seu bot (ex.: `Criador`) para criar a skill local com o conteúdo do `SKILL.md` correspondente e instalá-la no agente desejado. Em `editar` e `multicam`, substitua `<CAMINHO_DO_REPO_EDICAO>` pelo caminho onde você salvou os scripts.
