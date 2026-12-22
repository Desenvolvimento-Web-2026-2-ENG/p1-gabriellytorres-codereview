# Code Review — P1 Desenvolvimento Web

- **Aluno(a):** Gabrielly Torres
- **Matrícula:** 202311250172
- **Versão do Projeto:** Versão A (Catálogo de Livros Técnicos)
- **Data da Entrega:** 22/12/2026

---

## Apontamento 1 — Arquivo CSS servido com MIME incorreto
- **Arquivo e Linha:** `server.mjs` (linhas 37–41)
- **Eixo Temático:** Servidor Web / HTTP
- **Severidade:** Crítico
- **Diagnóstico e Impacto:** A aplicação associa a extensão `.css` ao tipo de conteúdo `text/plain`, em vez de `text/css`. Quando o navegador recebe o arquivo `/styles.css`, ele é tratado como texto simples e não como uma folha de estilos. Como consequência, o navegador não aplica as regras de CSS da página, deixando o catálogo sem o layout definido no projeto.
- **Evidência:** A saída do comando `curl.exe -i http://localhost:3000/styles.css` mostrou `HTTP/1.1 200 OK` e `Content-Type: text/plain; charset=utf-8`. O efeito prático pode ser observado na imagem abaixo, que mostra a página sem o CSS aplicado.

![Página sem CSS aplicado](./evidencias/teste1_tela.png)
- **Correção Proposta:**
```javascript
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};
```

---

## Apontamento 2 — Rota inexistente responde com status 200
- **Arquivo e Linha:** `server.mjs` (linhas 88–90)
- **Eixo Temático:** HTTP
- **Severidade:** Crítico
- **Diagnóstico e Impacto:** O fallback do servidor retorna `200 OK` quando a rota solicitada não existe. Isso mascara um erro real de recurso não encontrado: clientes, navegadores e mecanismos de cache podem interpretar como sucesso uma página que contém apenas a mensagem `Erro: recurso não encontrado.`. O código correto deveria responder com `404 Not Found`.
- **Evidência:** Ao executar `curl.exe -i http://localhost:3000/rota-inexistente`, o servidor respondeu `HTTP/1.1 200 OK`, declarou `Content-Type: text/plain; charset=utf-8` e exibiu no corpo `Erro: recurso não encontrado.`. A resposta pode ser conferida na evidência abaixo.

![Resposta 200 para rota inexistente](./evidencias/teste2_rota-inexistente.png)
- **Correção Proposta:**
```javascript
res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
res.end('Erro: recurso não encontrado.');
```

---

## Apontamento 3 — Método POST não permitido responde com status 200
- **Arquivo e Linha:** `server.mjs` (linhas 64–90)
- **Eixo Temático:** HTTP
- **Severidade:** Crítico
- **Diagnóstico e Impacto:** A rota `/api/livros` existe somente para requisições `GET`, mas o servidor não implementa o tratamento específico de métodos não permitidos. Ao receber `POST`, o fallback responde `200 OK` e o texto `Erro: recurso não encontrado.`, igualando um método incorreto a uma rota inexistente. O código deveria diferenciar os casos e responder `405 Method Not Allowed`, informando quais métodos estão disponíveis no cabeçalho `Allow`.
- **Evidência:** Ao executar `curl.exe -i -X POST http://localhost:3000/api/livros`, o servidor respondeu `HTTP/1.1 200 OK`, com `Content-Type: text/plain; charset=utf-8`, e no corpo `Erro: recurso não encontrado.`

![Método POST respondendo com status 200](./evidencias/teste3-metodo-post.png)
- **Correção Proposta:**
```javascript
if (pathname === '/api/livros') {
  if (req.method !== 'GET') {
    res.writeHead(405, {
      'Allow': 'GET',
      'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end('Método HTTP não permitido.');
    return;
  }
}
```

---

## Apontamento 4 — Estrutura HTML não utiliza elementos semânticos
- **Arquivo e Linha:** `public/index.html` (linhas 11–45)
- **Eixo Temático:** HTML
- **Severidade:** Moderado
- **Diagnóstico e Impacto:** A página utiliza `div` para representar áreas com significado estrutural, como o cabeçalho, o menu de navegação, o conteúdo principal, o painel de cadastro e a lista de livros. Essas áreas não usam elementos semânticos como `header`, `nav`, `main`, `section` e `h1`. Além disso, os títulos visuais são representados por `div` e não por elementos de título. Isso reduz a compreensão da estrutura da página por tecnologias assistivas e pelas ferramentas de navegação por semântica.
- **Evidência:** O print da inspeção HTML mostra o código completo da estrutura da página. Nele, o cabeçalho aparece como `<div id="topo">`, o menu como `<div class="menu">`, o conteúdo como `<div id="conteudo">` e os títulos como `<div class="titulo-principal">` e `<div class="subtitulo">`, sem elementos semânticos correspondentes.

![Estrutura HTML com uso excessivo de div](./evidencias/teste4_html.png)
- **Correção Proposta:**
```html
<header id="topo">
  <h1 class="titulo-principal">Catálogo de Livros Técnicos</h1>
  <nav class="menu" aria-label="Navegação principal">
    <a href="/">Início</a>
  </nav>
</header>

<main id="conteudo">
  <section class="painel-cadastro">
    <h2>Sugerir Novo Livro</h2>
  </section>

  <section class="secao-lista">
    <h2>Acervo Disponível</h2>
  </section>
</main>
```

---

## Apontamento 5 — Grid utiliza três colunas fixas sem responsividade
- **Arquivo e Linha:** `public/styles.css` (linhas 72–75)
- **Eixo Temático:** CSS
- **Severidade:** Moderado
- **Diagnóstico e Impacto:** O elemento `.grid-livros` define exatamente três colunas com `380px` de largura cada uma. Essa configuração não se adapta ao tamanho da tela e não possui media queries nem colunas flexíveis. Em telas menores, o conjunto pode ultrapassar a largura disponível, causando conteúdo cortado ou barra horizontal. O uso mais adequado seria uma quantidade de colunas ajustável ao espaço disponível.
- **Evidência:** A primeira captura mostra a regra `.grid-livros` com `grid-template-columns: 380px 380px 380px;`. A segunda captura mostra que o navegador recebeu `/styles.css` com `Content-Type: text/plain; charset=utf-8`, evidenciando também que o layout não é aplicado corretamente neste ambiente.

![Regra CSS com três colunas fixas](./evidencias/teste5_regra-380px.png)

![Content-Type incorreto da folha de estilos](./evidencias/teste5_content-type-destacado.png)
- **Correção Proposta:**
```css
.grid-livros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 16px;
}
```

---

## Apontamento 6 — Persistência no Local Storage usa formato inválido
- **Arquivo e Linha:** `public/app.js` (linhas 12–19 e 58)
- **Eixo Temático:** JavaScript
- **Severidade:** Crítico
- **Diagnóstico e Impacto:** Após cadastrar um novo livro, o código passa o array `livros` diretamente para `localStorage.setItem`. Como o método não recebe automaticamente um objeto JSON serializado, o navegador salva uma representação textual dos objetos. Ao recarregar a página, `JSON.parse` não consegue interpretar esse texto e gera um erro no Console. Dessa forma, o cache deixa de funcionar e a aplicação descarta os livros personalizados persistidos.
- **Evidência:** Na aba Application, a chave `catalogo_livros` aparece com o valor `[object Object],[object Object],[object Object],[object Object]`. Após o recarregamento, o Console mostra `SyntaxError: Unexpected token 'o', "[object Obj]..." is not valid JSON`.

![Valor inválido no Local Storage](./evidencias/teste6-local-storage.png)

![Erro de JSON após recarregar](./evidencias/teste6-console-json.png)
- **Correção Proposta:**
```javascript
livros.push(novoLivro);
localStorage.setItem(STORAGE_KEY, JSON.stringify(livros));
```

---

## Apontamento 7 — Cadastro aceita campos vazios
- **Arquivo e Linha:** `public/index.html` (linhas 23–39) e `public/app.js` (linhas 47–63)
- **Eixo Temático:** HTML / JavaScript
- **Severidade:** Crítico
- **Diagnóstico e Impacto:** O formulário não utiliza o elemento `<form>`, não informa campos obrigatórios com `required` e o botão de cadastro é uma `div`. Além disso, o JavaScript adiciona o objeto ao array mesmo quando os valores dos inputs estão vazios. Assim, o usuário consegue criar um card sem título, autor ou contato, sem qualquer mensagem de validação.
- **Evidência:** Após deixar os campos vazios e clicar em **Adicionar ao Catálogo**, a aplicação criou um novo card contendo as linhas vazias `Autor:` e `Contato:`. O cadastro foi concluído sem alerta ou bloqueio do navegador.

![Cadastro vazio criando um card](./evidencias/teste7_cadastro-vazio-depois.png)
- **Correção Proposta:**
```html
<form id="form-livro">
  <input type="text" id="input-titulo" required>
  <input type="text" id="input-autor" required>
  <input type="email" id="input-contato" required>
  <button type="submit" id="btn-adicionar">Adicionar ao Catálogo</button>
</form>
```

```javascript
const formLivro = document.getElementById('form-livro');

formLivro.addEventListener('submit', (evento) => {
  evento.preventDefault();

  if (!formLivro.checkValidity()) {
    formLivro.reportValidity();
    return;
  }

  const novoLivro = {
    titulo: inputTitulo.value.trim(),
    autor: inputAutor.value.trim(),
    contato: inputContato.value.trim()
  };

  livros.push(novoLivro);
  renderizarLivros();
  formLivro.reset();
});
```

---

## Apontamento 8 — API JSON declara o tipo HTML
- **Arquivo e Linha:** `server.mjs` (linhas 64–67)
- **Eixo Temático:** HTTP / Servidor Web
- **Severidade:** Moderado
- **Diagnóstico e Impacto:** A rota `/api/livros` utiliza `text/html; charset=utf-8`, embora o corpo da resposta seja um array JSON serializado. O cabeçalho incorreto pode fazer clientes interpretarem o resultado como HTML ou deixar a negociação de conteúdo inconsistente. O tipo adequado para uma API que devolve JSON é `application/json; charset=utf-8`.
- **Evidência:** Ao executar `curl.exe -i http://localhost:3000/api/livros`, a resposta mostrou `HTTP/1.1 200 OK` e `Content-Type: text/html; charset=utf-8`, enquanto o corpo continha JSON.

![API JSON respondendo com MIME HTML](./evidencias/teste8-api-json.png)
- **Correção Proposta:**
```javascript
if (pathname === '/api/livros' && req.method === 'GET') {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(LIVROS_INICIAIS));
  return;
}
```
