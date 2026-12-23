---
name: sites-profissionais
description: Cria, redesenha e revisa sites, landing pages e páginas de venda com acabamento profissional, sem cara de feito por IA. Cobre direção visual, textos que convertem, animação, celular, desempenho, SEO e conferência antes de publicar. Use sempre que a pessoa pedir site, landing page, portfólio, página de vendas, formulário público ou painel, ou disser que uma página está genérica, amadora, feia no celular, lenta ou que não converte, mesmo que não cite "design".
license: MIT
---

# Sites profissionais

O objetivo é uma página que pareça feita por um estúdio para aquele cliente, fácil de usar no celular e que leve a pessoa a agir. Responda na língua da pessoa.

## Fluxo

1. **Entenda.** Descubra quem visita, a única ação que a página precisa gerar e o material real que existe (fotos, textos, números, depoimentos). Procure `GOSTO.md` no projeto e leia antes de qualquer decisão visual. Pergunte só o que muda o resultado; o resto, decida e avise.
2. **Escolha uma direção.** Escreva em uma frase a ideia da página, ligada ao assunto ("programa de teatro", "tabela impressa", "convite"). Se a pessoa ainda não tem direção, mostre 2 ou 3 caminhos que mudem a composição, não só a cor.
3. **Escreva os textos antes do layout.** O layout serve ao conteúdo. Leia `references/texto-e-conversao.md`.
4. **Construa pelo celular (360 px)** e depois componha o computador de verdade, sem esticar o celular. Leia `references/visual.md`.
5. **Anime por último.** A página precisa funcionar parada. Leia `references/movimento.md`.
6. **Confira.** Rode o verificador, olhe os prints e corrija. Leia `references/entrega.md`.
7. **Registre o gosto.** Cada aprovação ou reprovação vira uma linha com o motivo em `GOSTO.md` (modelo em `assets/GOSTO.md`). É o que evita repetir o erro.

Em ajuste pequeno, vá direto ao ponto: leia só a referência do assunto e não refaça o que já foi aprovado.

## O que ler

| Assunto | Arquivo |
|---|---|
| Composição, tipografia, cor, foto, temas | `references/visual.md` |
| Títulos, ordem das seções, preço, prova, formulários | `references/texto-e-conversao.md` |
| Entradas, rolagem, desempenho das animações | `references/movimento.md` |
| Bugs de iPhone, Samsung, fontes, PDF e e-mail | `references/aparelhos.md` |
| Painéis, áreas logadas e sites para vários clientes | `references/paineis-e-produto.md` |
| Teste, desempenho, SEO, privacidade, publicação | `references/entrega.md` |

## Regras que valem sempre

1. **Composição própria.** Trocar só cor e fonte de um modelo é o que dá cara de template. Mude estrutura, ritmo e comportamento.
2. **Nada dos clichês de IA:** degradê roxo, emoji como ícone, vidro fosco em tudo, grade de cartões iguais com ícone, tudo centralizado, ilustração improvisada em CSS ou SVG.
3. **Foto real cria a atmosfera.** Preserve o rosto; texto só sobre foto escurecida ou fundo liso.
4. **Texto de leitura fica parado.** Animação é para título, número, cartão e foto, uma vez só.
5. **Clareza ganha de minimalismo.** Link parece link, ícone tem nome, o que se usa muito fica à vista.
6. **Nada vaza, corta ou pula**, com nome de 2 ou de 60 letras, com lista vazia ou cheia.
7. **Nada inventado.** Sem depoimento falso, urgência falsa, número sem fonte ou promessa que o produto não cumpre. Falta material? Marque o que falta e peça.
8. **Diga o que não foi testado.** Emulador não é iPhone de verdade.

## Verificador

Exige Node 18+ e Playwright com Chromium. Se faltar, instale você mesmo no projeto (`npm i -D playwright` e `npx playwright install chromium`) e avise a pessoa em uma linha.

```bash
node <pasta-da-skill>/scripts/conferir.mjs http://localhost:3000 --saida ./prints
node <pasta-da-skill>/scripts/conferir.mjs http://localhost:3000 --pior-caso
```

Tira prints em 360, 820 e 1440 px e acusa: página que rola de lado, texto cortado, texto invisível, campo que dá zoom no iPhone, alvo pequeno de toque, imagem sem `alt` ou sem medida, salto de layout, erro no console e metadados faltando. `--pior-caso` troca o título principal por textos extremos. Ele não julga beleza: **abra os prints e olhe**.

## Como responder

Comece pelo resultado, em poucas linhas. Mudança visual vai com print de celular e computador; movimento, com vídeo curto. Liste à parte o que só a pessoa pode fazer ou conferir.
