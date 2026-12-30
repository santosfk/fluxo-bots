---
name: multicam
description: Edita vídeos do canal de tecnologia gravados em dois arquivos (tela com slides e áudio do microfone + câmera no rosto), alternando câmera cheia e tela dividida, fazendo crops, cortando silêncios, gagueiras, travadas e recomeços e nivelando o volume em MP4 1080p30. Use quando receber vídeo da tela e vídeo do rosto ou pedirem edição no formato de slides e câmera.
---

# Multicam (tela com slides + câmera no rosto)

Entrada: **vídeo da tela** (slides, com áudio do microfone) e **vídeo da câmera no rosto** (com áudio, usado só para sincronizar). Saída: MP4 1080p30.

- **Script no repositório:** `<CAMINHO_DO_REPO_EDICAO>/.claude/skills/multicam/scripts/multicam.py`
- O script faz a parte mecânica usando o `.venv` próprio do repositório (Python 3.10–3.12); **o agente** lê a transcrição, analisa as folhas de quadros e decide início, fim, alternâncias e cortes.

## Formato padrão

- Áudio sempre do vídeo da tela.
- Tela dividida: slides à esquerda (`1280x1080`) e rosto à direita (`640x1080`).
- Alternar com câmera cheia (zoom leve), sobretudo quando a pessoa olha para a lente, sem cortar informação do slide.
- Câmera cheia na introdução (até começar a citar os slides) e no encerramento (quando os slides terminam).
- Cortar silêncios, gagueiras, "é..."/"aaa..." longos, travadas e recomeços, mantendo a versão correta.
- Não distorcer a voz: apenas filtro de graves e volume em `-16 LUFS` (sem `afftdn` nem redução de ruído pesada).

## Passos

Seja `S = "<CAMINHO_DO_REPO_EDICAO>/.claude/skills/multicam/scripts/multicam.py"` e `T` uma pasta temporária vazia (uma por vídeo).

1. **Arquivos.** Confirmar qual arquivo é a **tela** e qual é o **rosto**. Nunca alterar, sobrescrever ou apagar os originais.
2. **Ambiente (uma vez por máquina, Python 3.10–3.12):** `python S instalar`.
3. **Preparar (rodar em background):**
   ```bash
   python S preparar --tela "<PASTA_DE_VIDEOS>/tela.mp4" --rosto "<PASTA_DE_VIDEOS>/camera.mp4" --trabalho T
   ```
   Conferir sincronia: erro máximo > 40 ms indica problema.
4. **Analisar e preencher `T/edicao.json`:**
   - Ler `T/transcricao.txt` inteiro.
   - Olhar `T/telas_*.jpg` (1 quadro a cada 5 s) para marcar início/fim dos slides e validar `recorte_slides`.
   - Olhar `T/rosto_*.jpg` e anotar 4 a 8 instantes olhando para a lente.
5. **Escolher cortes manuais:** silêncios são automáticos; em `cortes` entram hesitações, travadas, frases abandonadas e primeiras tentativas refeitas (`python S palavras T 100 110` para tempos exatos por palavra).
6. **Planejar e revisar:** `python S planejar T` e ler `T/revisao.txt` até o texto fluir.
7. **Renderizar (rodar em background):** `python S renderizar T`.
8. **Conferir:** `python S conferir T`, revisar `T/final_*.jpg` e o relatório "como cada corte soa".
9. **Relatar:** caminho final, duração antes e depois, trechos em câmera cheia, principais cortes e deixar claro que o vídeo não foi assistido nem ouvido.

## Cuidados

- Os dois vídeos precisam cobrir a mesma gravação **sem pausas**; pausa no meio quebra a sincronia.
- A etapa de rosto assume uma pessoa em quadro.
