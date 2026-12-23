# Detalhes

Nada aqui é necessário para começar. O [README](../README.md) basta.

## Outras formas de instalar

### Por comando

Com Node.js 22.20 ou mais novo, em qualquer agente:

```bash
npx skills add LeozinLL/sites-profissionais
```

### Como plugin do Claude Code

Um comando por vez, dentro do Claude Code:

```
/plugin marketplace add LeozinLL/sites-profissionais
```
```
/plugin install sites-profissionais@leozinll-skills
```

### Claude no navegador ou no aplicativo

1. [Baixe o zip](https://github.com/LeozinLL/sites-profissionais/raw/main/sites-profissionais.zip).
2. Abra **Plugins › Add › Upload plugin** e envie o arquivo.

Se o seu menu ainda mostra **Customize**, o caminho é **Customize › Skills › + › Create skill › Upload a skill**. A opção **Code execution and file creation** precisa estar ligada em **Settings › Capabilities**. Os menus mudam: na dúvida, veja a [ajuda oficial](https://support.claude.com/en/articles/12512180-use-skills).

## Atualizar

Peça à sua IA: "Atualize a skill sites-profissionais". Por comando: `npx skills update sites-profissionais`. No navegador, baixe o zip novo e envie de novo.

## Verificador

A IA usa sozinha. Para rodar por conta própria, com Node 18 ou mais novo:

```bash
npm i -D playwright
npx playwright install chromium
node caminho/para/sites-profissionais/scripts/conferir.mjs http://localhost:3000
```

| Opção | O que faz |
|---|---|
| `--saida pasta` | onde salvar os prints (padrão: `prints`) |
| `--pior-caso` | troca o título principal por um texto curto, um longo e uma palavra enorme |

Termina com `0` sem erros, `1` com erros e `2` se não conseguiu rodar.

**Limites:** usa o Chromium, então não reproduz os problemas do Safari. Letreiros e carrosséis podem gerar aviso de texto cortado sem ser defeito. Não substitui um celular de verdade nem uma avaliação completa de acessibilidade.

## O que tem dentro

```
skills/sites-profissionais/
├── SKILL.md              fluxo e regras que valem sempre
├── references/           um guia por assunto, aberto só quando preciso
├── scripts/conferir.mjs  verificador
└── assets/GOSTO.md       modelo do registro de gosto
```

## Adaptar ao seu gosto

- **Em um projeto:** escreva no `GOSTO.md` dele.
- **Em todos:** faça um fork e edite os arquivos de `references/`. Mantenha cada regra curta e com o motivo, que é o que ajuda a IA a decidir em casos novos.

## Contribuir

Abra uma issue ou um pull request com o problema, a causa e a solução. Em bug de navegador, diga o aparelho e a versão. Não envie dados de clientes. Se mudar a skill, gere o zip de novo, a partir da raiz:

```bash
cd skills
zip -r ../sites-profissionais.zip sites-profissionais
```

## Vale conhecer

Projetos independentes que combinam com este: [skills do Emil Kowalski](https://github.com/emilkowalski/skills), sobre acabamento e animação, e [skills da Anthropic](https://github.com/anthropics/skills), com exemplos oficiais.
