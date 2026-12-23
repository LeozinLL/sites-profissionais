# Sites profissionais

Uma skill que ensina o Claude, e outros agentes de IA, a criar e revisar sites e landing pages com acabamento de estúdio, sem cara de feito por IA.

Você pede em português normal. Ela cuida de visual, textos, animação, celular e conferência antes de publicar.

## Instale pedindo para a IA

Cole isto no Claude Code, Cursor, Codex ou outro agente que mexa nos seus arquivos:

```text
Instale para mim a skill deste repositório: https://github.com/LeozinLL/sites-profissionais

Copie a pasta skills/sites-profissionais inteira para a pasta de skills que você usa
(no Claude Code, ~/.claude/skills/). Não sobrescreva nada sem me perguntar.
No final, confirme que funcionou e me dê um exemplo de pedido.
```

Se a skill não aparecer, abra uma conversa nova.

<details>
<summary><b>Prefiro instalar com comandos</b></summary>

**Claude Code**, um comando por vez:

```
/plugin marketplace add LeozinLL/sites-profissionais
```
```
/plugin install sites-profissionais@leozinll-skills
```

**Cursor, Codex e outros**, com Node.js 22.20 ou mais novo:

```bash
npx skills add LeozinLL/sites-profissionais
```

</details>

<details>
<summary><b>Uso o Claude no navegador ou no celular</b></summary>

1. Baixe este repositório em **Code › Download ZIP** e descompacte.
2. Compacte só a pasta `skills/sites-profissionais`.
3. Em [claude.ai](https://claude.ai), abra **Plugins › Add › Upload plugin** e envie o arquivo. Se o seu menu mostra **Customize**, use **Customize › Skills › + › Create skill › Upload a skill**.

Deixe ligada a opção **Code execution and file creation** em **Settings › Capabilities**. Se a sua tela for diferente, veja a [ajuda oficial](https://support.claude.com/en/articles/12512180-use-skills).

</details>

## Use

Peça o que precisa. A skill entra sozinha quando o assunto é site.

**Criar do zero**

```text
Crie uma landing page para minha confeitaria de bolos de casamento.
Quem visita: noivas da minha cidade, quase sempre pelo celular.
O que quero: que peçam orçamento pelo WhatsApp.
As fotos estão na pasta fotos/. Se faltar informação, me pergunte.
```

**Melhorar o que já existe**

```text
Esta página está com cara de template. Diga o que mudar primeiro e por quê, depois aplique.
```

**Conferir antes de publicar**

```text
Confira este site no celular e no computador, corrija os erros e me mostre os prints.
```

Se ela não entrar sozinha, comece o pedido com "Use a skill sites-profissionais".

### Para o resultado sair melhor

- **Mande material real:** fotos, textos, preços e depoimentos.
- **Mostre 2 ou 3 sites de que gosta** e diga o que gosta em cada um.
- **Ao reprovar algo, diga o motivo.** Ela anota em `GOSTO.md`, no seu projeto, para não repetir.
- **Olhe em um celular de verdade** antes de publicar.

## Verificador de páginas

A skill inclui um script que abre a página em tamanho de celular, tablet e computador, tira prints e aponta problemas, como página que rola de lado ou imagem quebrada. O terceiro pedido acima já faz a IA usá-lo.

<details>
<summary><b>Rodar por conta própria, sem IA</b></summary>

Precisa de Node.js 18 ou mais novo. No seu projeto:

```bash
npm i -D playwright
npx playwright install chromium
node caminho/para/sites-profissionais/scripts/conferir.mjs http://localhost:3000
```

| Opção | O que faz |
|---|---|
| `--saida pasta` | onde salvar os prints (padrão: `prints`) |
| `--pior-caso` | testa o título principal com textos muito curtos e muito longos |

Termina com código `0` sem erros, `1` com erros e `2` se não conseguiu rodar, então serve em integração contínua.

Ele usa o Chromium, então não reproduz problemas do Safari. Letreiros e carrosséis podem gerar aviso de texto cortado sem ser defeito. Não substitui uma avaliação completa de acessibilidade.

</details>

## Adapte ao seu gosto

As regras são opiniões testadas, não leis. Para mudar em um projeto, peça: "anote no GOSTO.md que eu prefiro fundo claro". Para mudar em todos, faça um fork e edite os arquivos abaixo.

| Arquivo em `skills/sites-profissionais` | Assunto |
|---|---|
| `SKILL.md` | fluxo e regras que valem sempre |
| `references/visual.md` | composição, tipografia, cor, foto |
| `references/texto-e-conversao.md` | textos, ordem, preço, formulários |
| `references/movimento.md` | animação e desempenho |
| `references/aparelhos.md` | iPhone, Samsung, fontes, PDF, e-mail |
| `references/paineis-e-produto.md` | painéis e sites para vários clientes |
| `references/entrega.md` | testes, SEO, privacidade, publicação |

## Contribua

Abra uma issue ou um pull request com o problema, a causa e a solução. Em bug de navegador, diga o aparelho e a versão. Não envie dados de clientes.

Também vale conhecer as [skills do Emil Kowalski](https://github.com/emilkowalski/skills), sobre acabamento e animação, e as [da Anthropic](https://github.com/anthropics/skills), com exemplos oficiais.

## Licença

[MIT](LICENSE). Use, altere e compartilhe, inclusive em trabalho pago.
