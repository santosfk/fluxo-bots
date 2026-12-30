---
name: editar
description: Edita vídeos de react, gravações de tela, tutoriais ou aulas cortando silêncios, reduzindo ruído de fundo e normalizando o volume em H.264 + AAC, com opção de unir vários vídeos. Use para vídeos de react ou quando pedirem para cortar silêncios, reduzir ruído, nivelar volume ou juntar vídeos sem alterar enquadramento.
---

# Editar vídeo (silêncio, ruído e volume)

Pipeline com FFmpeg que executa, nesta ordem: **reduz ruído**, **corta silêncios**, **normaliza o volume** e reencoda em H.264 + AAC. Com `--juntar`, une os vídeos editados na ordem informada, sem recomprimir.

- **Script no repositório:** `<CAMINHO_DO_REPO_EDICAO>/.claude/skills/editar/scripts/editar.py`
- Usa apenas a biblioteca padrão do Python + FFmpeg (procura nesta ordem: variável `FFMPEG`, `ffmpeg` no `PATH`, pacote Python `imageio-ffmpeg`).
- Para vídeos de **react**: fazer apenas cortes de silêncio e ajuste de áudio, **sem crops nem mudança de enquadramento**. Só usar `--juntar` se o usuário pedir.

## Passos

1. **Confirmar os arquivos.** Pedir o caminho completo do(s) vídeo(s) se faltar. Nunca alterar, sobrescrever ou apagar os originais.
2. **Checar FFmpeg (se falhar).** Usar `imageio-ffmpeg` se `ffmpeg` não estiver no `PATH`.
3. **Inspecionar (opcional).** Verificar duração, resolução, fps e volume médio. Se o áudio for muito baixo (média abaixo de `-40 dB`), baixar `--limiar` (ex.: `-42`).
4. **Executar:**
   ```bash
   python "<CAMINHO_DO_REPO_EDICAO>/.claude/skills/editar/scripts/editar.py" "<PASTA_DE_VIDEOS>/video.mp4"
   python "<CAMINHO_DO_REPO_EDICAO>/.claude/skills/editar/scripts/editar.py" "parte1.mp4" "parte2.mp4" --juntar -o "completo.mp4"
   ```
   Para arquivos grandes (vários GB), rodar em background se passar de 2 minutos.
5. **Conferir e relatar.** Informar: caminho do arquivo final, duração antes e depois, número de cortes, tamanho do arquivo e deixar claro que o vídeo não foi assistido nem ouvido (apenas metadados conferidos).

## Opções principais

| Opção | Padrão | Efeito |
| :--- | :--- | :--- |
| `--limiar` | `-35` | dB abaixo dos quais conta como silêncio |
| `--min-silencio` | `0.6` | duração mínima (s) para cortar |
| `--margem` | `0.2` | segundos de silêncio mantidos nas pontas de cada corte |
| `--ruido` | `12` | redução de ruído em dB (`0` desliga) |
| `--lufs` | `-16` | volume final (padrão YouTube/redes sociais) |
| `--crf` | `20` | qualidade H.264 (menor = melhor e arquivo maior) |
| `--sem-corte` | | só reduz ruído e normaliza |
| `--remover INI-FIM` | | remove trecho em segundos além dos silêncios (pode repetir) |
| `--sem-normalizar` | | não altera o volume |
| `--juntar` | | une os editados em `completo.mp4` (ou `-o`) |

## Cuidados

- **Nunca sobrescreve o original:** a saída padrão é `<nome> editado.mp4` ao lado do original.
- **Corte só por áudio:** pausas com ação visual na tela também são cortadas; avisar o usuário quando relevante.
- **Ruído:** `--ruido` acima de `20` deixa a voz metálica; testar `18` antes de algo mais agressivo.
- **União (`--juntar`):** exige mesma resolução e fps entre os vídeos. Saída sempre em 48 kHz mantendo o fps original.
