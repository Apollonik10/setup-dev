📦 Setup Dev Mobile (Termux + Acode)
🧠 Visão geral
Este projeto usa ferramentas padrão do ecossistema JavaScript para garantir:
qualidade de código
padronização
menos bugs (principalmente código gerado por IA)
workflow profissional mesmo no celular

🛠️ Ferramentas e o que cada uma faz
🔍 ESLint
Detecta erros e más práticas no código JavaScript.
👉 Te ajuda a:
evitar bugs
manter padrão de código
entender erros que a IA deixa passar

🎨 Prettier
Formata automaticamente o código.
👉 Te ajuda a:
deixar tudo organizado
evitar briga com estilo (indentação, aspas, etc.)
manter consistência no projeto

🧠 TypeScript
Adiciona tipagem ao JavaScript.
👉 Te ajuda a:
pegar erros antes de rodar
evitar bugs silenciosos
entender melhor o código

🧪 Vitest
Framework de testes.
👉 Te ajuda a:
validar funções automaticamente
garantir que mudanças não quebrem o app
confiar mais no código da IA

🐶 Husky
Roda scripts automaticamente antes do commit.
👉 Te ajuda a:
impedir commit com erro
forçar lint/test antes de subir código

🔎 ripgrep
Busca texto no projeto (muito rápido).
👉 Te ajuda a:
encontrar erros
navegar no código grande

📂 fd
Busca arquivos rapidamente.
👉 Te ajuda a:
achar arquivos sem perder tempo

⚡ fzf
Busca interativa no terminal.
👉 Te ajuda a:
abrir arquivos rápido
navegar sem sair do terminal

🖥️ tmux
Divide o terminal em vários painéis.
👉 Te ajuda a:
rodar servidor + git + código ao mesmo tempo
simular uma IDE no celular

🔄 GitHub Actions
Automação no repositório.
👉 Te ajuda a:
rodar lint/test automático
validar código sem depender do seu celular

⚙️ Como tudo funciona junto
Fluxo ideal:
Bash

# 1. Escreve código no Acode

# 2. Testa e valida

npm run lint
npm run typecheck
npm test

# 3. Commit seguro

git add .
git commit -m "feat: ..."
git push
🧱 Pipeline mental (ESSENCIAL)
Sempre siga isso:

IA → ESLint → TypeScript → Testes → Commit
Se pular isso, você vai acumular bug.
📱 Otimizações Mobile (seu cenário)
Evite ferramentas pesadas (ex: Docker)
Prefira CLI leve (eslint, tsc, vitest)
Use tmux pra multitarefa
Use ripgrep ao invés de IDE search
Rode servidor leve:
