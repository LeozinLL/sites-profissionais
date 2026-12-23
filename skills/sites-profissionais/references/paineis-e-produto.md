# Painéis e sites para vários clientes

## Interface do painel
- Tudo que se usa fica à vista. Menu que abre outro menu esconde função; clareza vale mais que poucos botões.
- O que se troca com frequência fica no topo, sempre no mesmo lugar.
- Um único "Publicar" para todos os rascunhos, com aviso antes de sair sem salvar.
- O botão Voltar do celular volta de aba, não sai do painel.
- Prévia ao lado no computador e em tela cheia no celular. Miniatura fixa ocupa espaço e não mostra nada.
- Prefira diálogo próprio a `confirm()`, e "Desfazer" a perguntar "tem certeza?" quando der para reverter.
- Lista que reordena funciona com mouse, toque longo e teclado.
- Esqueleto de carregamento do tamanho final, para nada empurrar a tela.
- Início: link para copiar e abrir, o que falta completar e atalhos. Gráficos no fim.
- O site novo precisa nascer bonito, com um modelo bem preenchido: é a primeira impressão do produto.

## Uma base, vários sites
- Diferença entre clientes é **dado**, nunca `if` com nome de cliente.
- Toda consulta filtra pelo cliente, e testes automáticos provam que um não vê o outro.
- A sessão é presa ao site; monte links por uma função única.
- Um esquema de validação é a fonte da verdade de formulário, API e importação. Cuide para não mandar a biblioteca inteira ao navegador.
- Migração de banco é sempre arquivo novo. Comandos de criar recusam endereço existente em vez de sobrescrever.
- Dados editados pelo cliente no ar valem mais que o arquivo de origem: não recrie por cima.

## Segurança mínima
- Valide no servidor, limite tentativas de login e envios públicos, confira a origem das requisições.
- Upload: verifique os bytes, não só a extensão; limite tamanho e quantidade.
- Link de acesso: uso único, prazo curto e só o hash no banco.
- "Esqueci a senha" responde igual exista ou não a conta.
- Pagamento: a confirmação vem do aviso do provedor ao servidor, conferida e tratada uma vez só, nunca da página de "obrigado". O cartão não passa pelo seu servidor.
- Segredos ficam no serviço de hospedagem, nunca no código, em print ou em conversa.
