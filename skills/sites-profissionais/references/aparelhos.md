# Aparelhos: problema, causa, solução

Casos encontrados em projetos reais. Navegadores mudam: confirme no aparelho antes de tratar como regra.

## iPhone
| Problema | Causa | Solução |
|---|---|---|
| Tela dá zoom ao tocar no campo | campo com fonte menor que 16 px | 16 px ou mais em `pointer: coarse`. Não bloqueie o zoom da pessoa |
| Difícil arrastar a barra de rolagem | `overflow-x: clip` no `body` passa para a janela como `hidden` | corte lateral em um elemento interno, como `main` |
| Título estoura ou muda de tamanho | medido antes de a fonte chegar | meça de novo em `document.fonts` (`loadingdone`) e no `load` |
| Letra cortada na animação | máscara junto com transformação | ver `movimento.md` |
| Capa pula ao rolar | `100vh` conta a barra do navegador | `100svh`, com `100vh` de reserva antes |
| Conteúdo sob a barra de baixo | área segura | `env(safe-area-inset-bottom)` |
| Toque no gráfico não responde | eventos de ponteiro no contêiner | cada ponto é um `button` |

## Android
- **Samsung Internet e modo escuro forçado:** o navegador pode repintar o site e estragar as cores. `color-scheme: only light` ou `only dark` resolve no Chrome; no Samsung pode não resolver. Avise o cliente que é ajuste do aparelho.
- Celular simples sofre com desfoque, vidro e sombra grande.

## Texto de tamanho imprevisível
1. Encolha até um mínimo legível, medindo a largura real depois de aplicar.
2. Se não couber, quebre em linhas.
3. Palavra única enorme: `overflow-wrap: anywhere`.
4. Em menu e cabeçalho: reticências, com `min-width: 0` no item flexível.

Desconte itálico e sombra da largura disponível. Limite também pela altura da tela.

## Fontes
- Hospede no próprio site, só com os caracteres necessários, e use `preload` só na do título. É mais rápido e evita mandar dados do visitante a terceiros.
- Ao trocar de provedor, confira a lista toda: a que faltar cai em silêncio na fonte do sistema.

## PDF e impressão
- No iPhone, degradê com transparência pode virar bloco sólido e esconder a foto. Desenhe foto e sombra juntas em um `canvas` ou use cor lisa.
- O iPhone aplica margem própria. Trabalhe com proporção, não com altura fixa em milímetros, e deixe o conteúdo longo ir para a segunda página.
- Prefira a impressão do navegador. Gerar PDF por captura no cliente quebra com facilidade.

## E-mail
- Desenhe no claro e adapte com `prefers-color-scheme: dark`. Alguns aplicativos invertem as cores por conta própria e um e-mail escuro sai trocado.
- Logo em PNG: há leitores que não mostram SVG.
- Não há JavaScript em e-mail. Para confirmar um código com um toque, use um link com o código no `#`, que não chega ao servidor.
