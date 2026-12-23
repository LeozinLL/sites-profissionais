# Instalação (instruções para a IA)

A pessoa pediu para instalar a skill `sites-profissionais`. Faça por ela, sem pedir que rode comandos.

1. **Descubra qual agente você é** e use o nome correspondente: `claude-code`, `cursor`, `codex` ou outro aceito pela ferramenta `skills`.
2. **Instale para todos os projetos.** Com Node.js 22.20 ou mais novo:

   ```bash
   npx skills add LeozinLL/sites-profissionais -g -y -a <agente>
   ```

   Sem Node nessa versão, ou se o comando falhar, clone este repositório em uma pasta temporária e copie `skills/sites-profissionais` inteira para a pasta de skills do usuário. No Claude Code é `~/.claude/skills/`. Para outro agente, confira a pasta na documentação dele.
3. **Se já existir uma versão instalada**, veja se a pessoa mudou algo nela antes de substituir. Se mudou, pergunte.
4. **Confira** se `SKILL.md`, `references/`, `scripts/` e `assets/` estão no destino.
5. **Não instale mais nada agora.** O verificador usa o Playwright, que pode ser instalado depois, no projeto em que for preciso.

Ao terminar, diga em poucas linhas:

- que está instalada e se é preciso abrir uma conversa nova para ela aparecer;
- um exemplo para testar: "Crie uma landing page para uma confeitaria. Quero receber pedidos de orçamento."

Se algo falhar, diga o que falhou e o próximo passo, sem fingir que deu certo.
