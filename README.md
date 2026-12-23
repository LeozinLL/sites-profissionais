# Sites profissionais

Uma skill para o Claude, e para outros agentes de código, criar e revisar sites e landing pages com acabamento de estúdio, sem cara de feito por IA.

Ela reúne o que funcionou, e o que foi reprovado, em projetos reais: composição, tipografia, textos que convertem, animação, bugs de iPhone e Samsung, painéis e conferência antes de publicar. Vem com um verificador que abre a página em três telas, tira prints e aponta problemas.

## Instalação

### Claude Code

Dentro do Claude Code, um comando por vez:

```
/plugin marketplace add LeozinLL/sites-profissionais
```
```
/plugin install sites-profissionais@leozinll-skills
```

### Claude no navegador, computador ou celular

1. Baixe este repositório em **Code › Download ZIP** e descompacte.
2. Compacte só a pasta `skills/sites-profissionais`.
3. Em [claude.ai](https://claude.ai), abra **Plugins › Add › Upload plugin** e envie o arquivo. Se o seu menu ainda mostra **Customize**, o caminho é **Customize › Skills › + › Create skill › Upload a skill**.

A opção **Code execution and file creation** precisa estar ligada em **Settings › Capabilities**. Se algo não bater com a sua tela, veja a [ajuda oficial](https://support.claude.com/en/articles/12512180-use-skills).

### Cursor, Codex e outros

Com Node.js 22.20 ou mais novo:

```bash
npx skills add LeozinLL/sites-profissionais
```

### À mão

Copie a pasta `skills/sites-profissionais` para `.claude/skills/` no seu projeto, ou para `~/.claude/skills/` para usar em todos.

## Como usar

Peça normalmente. A skill entra sozinha quando o assunto é site:

- "Crie uma landing page para uma confeitaria de bolos de casamento. Quero receber pedidos de orçamento."
- "Essa página está com cara de template. O que mudar primeiro?"
- "Revise o site no celular antes de eu mandar para o cliente."
- "A página recebe visita, mas ninguém clica. Revise os textos e a ordem."

Para chamar direto no Claude Code: `/sites-profissionais:sites-profissionais` se instalou como plugin, ou `/sites-profissionais` se copiou a pasta.

### Para sair melhor

1. Diga quem visita e o que a pessoa deve fazer na página.
2. Mande material real: fotos, textos, números, depoimentos.
3. Mostre 2 ou 3 referências e diga o que gosta em cada uma.
4. Ao reprovar, diga o porquê. A skill anota em `GOSTO.md`, no seu projeto, e não repete o erro.
5. Olhe sempre em um celular de verdade antes de publicar.

## O que ela faz

1. Entende o público, a ação principal e o material.
2. Propõe uma direção com composição própria.
3. Escreve os textos antes do layout.
4. Constrói pelo celular e compõe o computador.
5. Anima só o que merece destaque.
6. Confere com o verificador e com os olhos.
7. Registra o que você aprovou e reprovou.

## O que tem dentro

```
skills/sites-profissionais/
├── SKILL.md                      fluxo e regras que valem sempre
├── references/
│   ├── visual.md                 composição, tipografia, cor, foto, temas
│   ├── texto-e-conversao.md      textos, ordem, preço, prova, formulários
│   ├── movimento.md              animação e desempenho
│   ├── aparelhos.md              iPhone, Samsung, fontes, PDF, e-mail
│   ├── paineis-e-produto.md      painéis e sites para vários clientes
│   └── entrega.md                testes, SEO, privacidade, publicação
├── scripts/conferir.mjs          verificador de páginas
└── assets/GOSTO.md               modelo do registro de gosto
```

O agente lê o `SKILL.md` e abre só a referência do assunto, para gastar pouco contexto.

## Verificador

Funciona sozinho, sem IA. Precisa de Node 18 ou mais novo e do Playwright no seu projeto:

```bash
npm i -D playwright
npx playwright install chromium
node caminho/para/sites-profissionais/scripts/conferir.mjs http://localhost:3000
```

| Opção | O que faz |
|---|---|
| `--saida pasta` | onde salvar os prints (padrão: `prints`) |
| `--pior-caso` | troca o título principal por um texto curto, um longo e uma palavra enorme |

**Erros:** página que rola de lado, campo que dá zoom no iPhone, campo sem rótulo, imagem sem `alt` ou quebrada, salto de layout, erro de script, falta de `lang`, `title` ou `viewport`.

**Avisos:** texto cortado ou invisível, alvo de toque pequeno, imagem sem medidas, quantidade de `h1`, falta de descrição, imagem de prévia ou endereço canônico, `noindex`.

Termina com código `0` sem erros, `1` com erros e `2` se não conseguiu rodar, então serve em integração contínua.

**Limites:** usa o Chromium, então não reproduz os problemas do Safari. Letreiros e carrosséis podem gerar aviso de texto cortado sem ser defeito. Não substitui uma avaliação completa de acessibilidade.

## Adaptar ao seu gosto

As regras são opiniões testadas, não leis. Para mudar:

- **Só em um projeto:** escreva no `GOSTO.md` dele.
- **Para sempre:** faça um fork e edite os arquivos de `references/`.

Mantenha cada regra curta e com o motivo. É o motivo que ajuda o agente a decidir em casos novos.

## Contribuir

Abra uma issue ou um pull request com o problema, a causa e a solução. Em caso de bug de navegador, diga o aparelho e a versão. Não envie dados de clientes.

## Vale conhecer

Projetos independentes que combinam bem com este:

- [Skills do Emil Kowalski](https://github.com/emilkowalski/skills), sobre acabamento e animação.
- [Skills da Anthropic](https://github.com/anthropics/skills), com exemplos oficiais.

## Licença

[MIT](LICENSE). Use, altere e compartilhe, inclusive em trabalho pago.
