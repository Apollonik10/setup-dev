📦 Setup Dev Mobile (Termux + Acode)
?# ⚙️ Setup Dev Mobile

Projeto focado em desenvolvedores que trabalham **100% pelo celular**, utilizando **Termux + Acode**, com foco em produtividade, organização e qualidade de código.

---

## 📱 Contexto

Este projeto foi criado para provar que é possível manter um fluxo profissional de desenvolvimento **sem computador**, aplicando:

- Boas práticas de código
- Validação automática
- Testes
- Integração contínua (CI)

---

## 🚀 Tecnologias utilizadas

- Node.js
- ESLint (lint de código)
- Prettier (formatação)
- TypeScript (checagem de tipos em JS)
- Vitest (testes automatizados)
- Git + GitHub
- GitHub Actions (CI)

---

## 🧪 Funcionalidades

### ✔ Lint automático
Detecta e corrige problemas no código:
```bash
npm run lint
npm run lint:fix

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
