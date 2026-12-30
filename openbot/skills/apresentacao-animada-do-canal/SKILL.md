---
name: apresentacao-animada-do-canal
description: Formato aprovado de apresentação para vídeos do canal de tecnologia: um HTML único com botões Avançar e Voltar, animações a cada clique, fundo animado e slides diretos, sem carimbos de confirmação nem rodapés explicativos. Use sempre que pedirem slides, apresentação ou deck para um vídeo, ou para refazer ou ajustar um deck do canal.
---

# Apresentação animada do canal

Resultado: um único arquivo HTML que se comporta como slide de verdade, para o apresentador comentar por cima durante a gravação.

## Como montar

1. Parta de um deck HTML base aprovado e troque conteúdo, desenhos e fundo pelo tema novo. Nenhum fato, texto ou número do exemplo passa para outro vídeo.
2. Use só fatos verificados da visão geral do tema ou da fonte primária. Confira unidades, limites e datas na fonte antes de desenhar. Desenhos proporcionais precisam bater com os números; se um desenho não puder ser proporcional, faça-o como esquema e diga isso na fala, não no slide.
3. Se a habilidade `distinctive-frontend-design` estiver instalada, carregue-a antes de definir a direção visual.
4. Siga a ordem dos tópicos do vídeo, agrupando em um slide os que formam um assunto.

## Formato obrigatório

- Palco 1920x1080 escalado para a janela.
- Botões visíveis "Voltar", "Avançar" e "Tela cheia", com contador. Sem rolagem lateral nem barra de rolagem.
- Teclas: setas, espaço, Enter, PageUp/PageDown (passador de slides), Home, End, `F` tela cheia, `H` esconde os controles, `N` texto de apoio, `A` revela o slide.
- Cada slide tem vários cliques; cada clique anima algo no próprio slide antes de passar ao próximo. Voltar para um slide mostra tudo revelado.
- Cada clique revela um dado ou uma parte do desenho. Não crie clique que só mostra carimbo, selo de confirmação ou frase de efeito.
- Animações que explicam o fato: contador, linha que se desenha, objeto que viaja, grade que se enche, caminho percorrido.
- Fundo animado ligado ao tema que muda de posição entre os slides.
- Mais desenho (SVG próprio) que texto: título curto e poucos rótulos grandes.
- Slides diretos: nada de rótulo acima do título, subtítulo, legenda menor sob um rótulo, carimbo de confirmação, frase de efeito, linha de conclusão ou rodapé explicativo. Rodapé de fonte é permitido, mas curto (só nome da fonte e ano).
- Apoio em `aside`, um por slide (só aparece com `N`): tópicos curtos com `[clique]` onde cada avanço acontece, detalhes e fontes.
- Respeitar `prefers-reduced-motion`. CSS, SVG e script no próprio arquivo; fontes da web com alternativa local.
- Sem logotipos ou fotos sem licença.

## Conferir antes de entregar

1. Abra no navegador servindo em `127.0.0.1`.
2. Fotografe cada slide totalmente revelado: sem texto cortado, sobreposto ou escondido pelos botões.
3. Clique "Avançar" até o fim, teste voltar e as teclas; confirme ausência de erros de script.
4. Encerre o servidor, apague arquivos temporários e anexe o HTML.
