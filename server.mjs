import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');

// Configuração de porta via variável de ambiente (padrão 3000)
const PORT = process.env.PORT || 3000;

const LIVROS_INICIAIS = [
  {
    id: 1,
    titulo: 'Redes de Computadores e a Internet',
    autor: 'Kurose & Ross',
    categoria: 'Redes',
    contato: 'biblioteca@eng.edu.br'
  },
  {
    id: 2,
    titulo: 'Sistemas Operacionais Modernos',
    autor: 'Andrew S. Tanenbaum',
    categoria: 'Sistemas',
    contato: 'biblioteca@eng.edu.br'
  },
  {
    id: 3,
    titulo: 'Código Limpo',
    autor: 'Robert C. Martin',
    categoria: 'Engenharia de Software',
    contato: 'biblioteca@eng.edu.br'
  }
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/plain; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function servirArquivoEstatico(res, caminhoArquivo) {
  const ext = path.extname(caminhoArquivo);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(caminhoArquivo, (err, data) => {
    if (err) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado no servidor.');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;

  // Rota de API para listar livros
  if (pathname === '/api/livros' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(JSON.stringify(LIVROS_INICIAIS));
    return;
  }

  // Rota institucional em HTML dinâmico
  if (pathname === '/sobre' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('<h1>Catálogo de Livros Técnicos</h1><p>Sistema acadêmico da disciplina de Desenvolvimento Web.</p>');
    return;
  }

  // Arquivos estáticos
  if (pathname === '/' && req.method === 'GET') {
    servirArquivoEstatico(res, path.join(PUBLIC_DIR, 'index.html'));
    return;
  }

  if ((pathname === '/styles.css' || pathname === '/app.js') && req.method === 'GET') {
    servirArquivoEstatico(res, path.join(PUBLIC_DIR, pathname.slice(1)));
    return;
  }

  // Fallback para rotas inexistentes ou métodos não tratados
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Erro: recurso não encontrado.');
});

server.listen(PORT, () => {
  console.log(`Servidor Versão A rodando em http://localhost:${PORT}`);
});
