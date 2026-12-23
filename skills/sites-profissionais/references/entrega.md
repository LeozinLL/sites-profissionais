# Entrega

## Proporção da conferência
- **Mudou o visual:** verificador, prints em celular, tablet e computador, e olhar cada um.
- **Não mudou o visual:** testes, tipos e o fluxo afetado. Comparar o CSS gerado antes e depois prova que nada mudou, sem print de tudo.

## Piores casos
Nome de 2 letras, de 60 letras e palavra única de 34; lista vazia, com 1 item e com 30; sem foto; foto em pé e deitada; internet lenta com fonte atrasada; tema claro e escuro; movimento reduzido; teclado; zoom de 200%.

## Desempenho
- Meta: LCP até 2,5 s, INP até 200 ms, CLS até 0,1.
- Fotos em WebP ou AVIF, no tamanho em que aparecem (`srcset`), com `width` e `height`. A da capa carrega na hora, com `fetchpriority="high"`; as outras, com `loading="lazy"`.
- Medição e gravação de sessão só depois da primeira interação, e só onde são necessárias.
- Confira em pagespeed.web.dev no modo celular, com o endereço publicado.

## Busca e compartilhamento
- `title` e `description` com nome, o que faz e cidade, quando o negócio é local.
- Imagem de prévia 1200x630, leve, com endereço completo. Teste colando o link em uma conversa.
- `canonical`, `sitemap.xml`, `robots.txt` e dados estruturados iguais ao que a página mostra (`Organization`, `Event`, `FAQPage`...).
- Cadastre no Google Search Console e envie o sitemap. Sem isso, a página pode demorar a aparecer.
- Prévia e site de teste com `noindex`. Confira se saiu ao publicar.
- Artigos que respondem a dúvidas reais do público trazem visita no longo prazo.

## Medir
- Campanhas com `utm_*`, guardando a origem junto com o contato, para saber de onde veio quem agiu.
- Exclua os próprios acessos. Olhe ação, não só visita.

## Privacidade e acessibilidade
- Política de privacidade e aviso junto ao formulário. Colete o mínimo e apague com prazo. Para regras locais (LGPD, GDPR), peça revisão de quem entende.
- Rode axe ou Lighthouse e navegue só com o teclado. Foco visível, rótulo em todo campo, `alt` que descreve.

## Publicar
1. Textos de exemplo, contatos provisórios e fotos de modelo removidos.
2. Links, formulário e e-mail testados de ponta a ponta.
3. Página de erro própria e domínio com HTTPS; `www` e endereço antigo redirecionam.
4. Pessoa aprovou os prints.
5. Caminho de volta conhecido antes de subir.
6. Depois de subir, abrir o endereço real em um iPhone e em um Android.
