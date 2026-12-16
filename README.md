# Projeto-Base P1 — Code Review (Versão A)
## Catálogo de Livros Técnicos

Este repositório contém uma aplicação web construída propositalmente com **falhas técnicas e más práticas** distribuídas entre **Protocolo HTTP, Servidor Web (Node.js nativo), HTML5, CSS3 e JavaScript (ES6+)**.

Sua missão é atuar como revisor(a) de código: executar a aplicação localmente, inspecionar seu comportamento real (DevTools / `curl`), diagnosticar os problemas e documentá-los no arquivo `REVIEW.md`.

---

## 1. Como executar o projeto localmente

Pré-requisito: **Node.js v18+** instalado.

```bash
# 1. Acesse a pasta do projeto
cd base-p1-codereview-a

# 2. Inicie o servidor HTTP nativo (sem dependências externas)
node server.mjs
```

Acesse no navegador: `http://localhost:3000`

Você também pode inspecionar as respostas HTTP via terminal:
```bash
curl -i http://localhost:3000/
```

---

## 2. Fluxo de Entrega (Prazo: 23/12/2026 às 23h59)

1. Faça um **Fork** deste repositório **para dentro da Organização da disciplina no GitHub**.
2. Renomeie o repositório do seu fork seguindo obrigatoriamente o padrão:
   ```text
   p1-nomealuno-codereview
   ```
   *(Exemplo: `p1-joaosilva-codereview`)*
3. Clone o seu fork, execute o projeto e investigue todas as camadas.
4. Preencha o arquivo **`REVIEW.md`** com todos os apontamentos encontrados e salve prints/logs de evidência na pasta **`evidencias/`**.
5. Faça `commit` e `push` até **23/12/2026 às 23h59**.
6. Envie o link do seu repositório na tarefa correspondente do **Google Classroom**.

> **Atenção:** A revisão será validada presencialmente na **Arguição Oral**. Certifique-se de compreender tecnicamente cada apontamento documentado.
