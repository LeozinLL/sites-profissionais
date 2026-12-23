# Movimento

## Quem se mexe
| Elemento | Movimento |
|---|---|
| Parágrafo, lista, contato, formulário | nenhum |
| Agenda, depoimento, linhas de lista | só opacidade, curta |
| Título, número, cartão, foto | o gesto da página, uma vez |
| Foto durante a rolagem | deslocamento leve, até uns 12 px no celular |

- Balançar texto dificulta a leitura. O efeito elástico fica só nas fotos.
- Escolha um gesto ligado à ideia (acender, carimbar, deslizar) e repita. Todo bloco subindo com fade é o clichê.
- Resposta a toque: 100 a 200 ms. Janelas e entradas: 200 a 500 ms. Saída mais rápida que a entrada.
- Mola em CSS: `linear()` com uma `cubic-bezier` de reserva.
- Animação que não informa e se repete a cada uso atrapalha.

## Desempenho
- Anime `transform` e `opacity`. Desfoque em bloco grande derruba os quadros por segundo; no máximo em um título.
- Em efeito de rolagem, leia todas as medidas antes de escrever estilos, pare o laço quando tudo assentar e use `IntersectionObserver`.
- Teste com CPU 4x mais lenta no DevTools.

## Segurança
- `prefers-reduced-motion: reduce` desliga deslocamento, elástico e repetição. O conteúdo aparece pronto.
- O conteúdo não pode depender da animação para existir. Sem JavaScript, tudo continua visível: esconda só depois de o script marcar a página.
- `@keyframes` só com `from` herda o final do próprio elemento. Se ele tem `opacity: 0`, fica invisível para sempre; escreva o `to`.
- Texto dividido em letras precisa do texto inteiro para leitor de tela e das letras com `aria-hidden`.
- Fonte manuscrita entra inteira; separar letras quebra as ligações.

## Nome ou título que sobe por trás de máscara
- `overflow: hidden` corta acento, itálico e sombra. Use `clip-path: inset(-.5em -.5em 0)`, que corta só embaixo, e remova ao terminar.
- Não combine a máscara com outra animação no mesmo elemento: o Safari recorta no meio do caminho.
- Só comece quando a fonte estiver pronta (`document.fonts.load`, com limite perto de 2 s). Se ainda cortar no iPhone, troque por opacidade.

## Aprovação
Movimento não se julga por print. Grave um vídeo curto da rolagem no celular.
