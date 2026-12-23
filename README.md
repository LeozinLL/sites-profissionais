# Sites profissionais

Uma skill que ensina a sua IA a criar sites e landing pages com cara de estúdio, e não de template.

Funciona com Claude, Cursor, Codex e outros agentes. Grátis, em português.

## Instalar

**Copie e cole na sua IA** (Claude Code, Cursor, Codex...):

```
Instale a skill deste repositório para eu usar em todos os meus projetos: https://github.com/LeozinLL/sites-profissionais
Siga o arquivo INSTALAR.md.
```

Ela faz o resto e avisa quando terminar.

**Usa o Claude no navegador ou no aplicativo?** [Baixe o zip](https://github.com/LeozinLL/sites-profissionais/raw/main/sites-profissionais.zip) e envie em **Plugins › Add › Upload plugin**. Não precisa descompactar. [Não achei esse menu](docs/detalhes.md#claude-no-navegador-ou-no-aplicativo).

## Usar

Peça com as suas palavras. A skill entra sozinha quando o assunto é site.

**Criar do zero**

```
Crie uma landing page para minha confeitaria de bolos de casamento.
Quem visita: noivas da minha cidade, quase sempre pelo celular.
O que quero: que peçam orçamento pelo WhatsApp.
As fotos estão na pasta fotos/. Se faltar informação, me pergunte.
```

**Melhorar o que já existe**

```
Esta página está com cara de template. Me mostre 2 caminhos diferentes antes de mudar.
```

**Conferir antes de publicar**

```
Confira o site no celular e no computador e corrija o que estiver quebrado.
```

Se ela não entrar sozinha, comece com "Use a skill sites-profissionais".

## Três dicas que mudam o resultado

1. **Diga quem visita e o que a pessoa deve fazer.** É o que decide a página.
2. **Mande material de verdade.** Fotos e textos reais valem mais que qualquer efeito.
3. **Quando não gostar, diga o porquê.** "Está tudo centralizado, parece genérico" vira regra no arquivo `GOSTO.md` do seu projeto, e a IA não repete o erro.

## O que a sua IA aprende

- **Visual:** composição própria, tipografia, cor e foto, sem os clichês de IA.
- **Texto:** títulos, ordem da página, preço e formulários que levam à ação.
- **Movimento:** o que animar, o que deixar parado e como não travar.
- **Celular:** soluções para problemas conhecidos de iPhone e Samsung.
- **Painéis:** áreas logadas e um sistema para vários clientes.
- **Entrega:** velocidade, Google, privacidade e checklist final.

Também vem um verificador que tira prints em três tamanhos de tela e aponta defeitos, como estes:

```
ERRO   a página rola de lado (500px em 360px)  (celular)
ERRO   campo com letra menor que 16px (dá zoom no iPhone)  (celular, tablet)
AVISO  falta og:image (prévia do link)  (celular, computador, tablet)
```

## Mais

- [Detalhes](docs/detalhes.md): instalar por comando, atualizar, verificador, adaptar e contribuir.
- [Licença MIT](LICENSE): use, altere e compartilhe, inclusive em trabalho pago.
