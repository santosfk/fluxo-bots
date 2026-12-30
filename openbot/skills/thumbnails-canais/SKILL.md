---
name: thumbnails-canais
description: Cria thumbnails 16:9 para YouTube seguindo os dois padrões visuais dos canais — Canal de Tecnologia (fundo branco/halftone, faixas vermelha e amarela estilo pincelada, logo/objeto no topo direito e personagem opcional à esquerda) e Canal de React (foto de fundo desfocada, rosto do apresentador recortado à direita e frase curta amarela com contorno preto na base). Use sempre que pedirem uma thumbnail, capa de vídeo ou variação para o canal de tecnologia ou para o canal de react.
---

# Thumbnails dos Canais (Tecnologia e React)

## Objetivo

Produzir thumbnails 16:9 de alto contraste e leitura imediata para YouTube respeitando a identidade visual do canal escolhido, sempre usando o gerador nativo de imagens (`image-generator`) e nunca geradores pagos por crédito (salvo pedido explícito).

## Fluxo de trabalho

1. **Identificar o canal:** confirmar se a capa é para o **Canal de Tecnologia** ou para o **Canal de React**.
2. **Conferir insumos:**
   - **Tecnologia:** texto curto em português para as duas faixas, logo/objeto temático (topo direito) e confirmação se haverá personagem à esquerda.
   - **React:** foto de fundo (cena reagida), foto do rosto do apresentador e frase curta em português para a base.
3. **Aplicar o padrão visual:**
   - **Padrão Tecnologia:** fundo claro com textura de papel e *halftone* nas bordas, detalhe vermelho diagonal no canto inferior esquerdo, sujeito opcional recortado à esquerda, logo/objeto no topo direito e texto curto em caixa alta, negrito itálico sem serifa, em duas faixas estilo pincelada à direita (faixa superior vermelha com texto branco; faixa inferior amarela com texto preto).
   - **Padrão React:** cena de fundo ocupando a tela inteira com desfoque suave, rosto/busto do apresentador recortado à direita com iluminação harmonizada e frase curta na base em amarelo vibrante com contorno e sombra preta forte.
4. **Gerar sempre 3 versões:** usar o subagente nativo `image-generator` com a imagem de referência correspondente e nunca alterar arquivos originais.
5. **Revisar e entregar:** inspecionar todas as 3 imagens (ortografia, acentuação, recorte, fidelidade do rosto e legibilidade em tamanho pequeno), refazer qualquer versão com erro e anexar as 3 no chat.
