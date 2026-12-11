// Baixa os repositórios públicos e traduz nome e descrição para português e inglês.
// Rodado pela automação .github/workflows/atualizar-repos.yml
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const user = process.env.USUARIO;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio' };
if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;

const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers });
if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);
const lista = await res.json();

const antigo = existsSync('repos.json') ? JSON.parse(readFileSync('repos.json', 'utf8')) : { repos: [] };
const porNome = Object.fromEntries((antigo.repos || []).map(r => [r.name, r]));

const humanize = n => { const s = n.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim(); return s.charAt(0).toUpperCase() + s.slice(1); };
async function traduzir(texto, alvo) {
  if (!texto) return '';
  try {
    const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${alvo}&dt=t&q=${encodeURIComponent(texto)}`);
    const j = await r.json();
    return (j[0] || []).map(s => s[0]).join('') || texto;
  } catch { return texto; }
}

const repos = [];
for (const r of lista) {
  const velho = porNome[r.name];
  const mesmo = velho && velho.description === r.description;   // só traduz de novo se a descrição mudou
  const item = {
    name: r.name, description: r.description, html_url: r.html_url, language: r.language,
    stargazers_count: r.stargazers_count, forks_count: r.forks_count, fork: r.fork, archived: r.archived,
    topics: r.topics, updated_at: r.updated_at, pushed_at: r.pushed_at
  };
  for (const alvo of ['pt', 'en']) {
    item['titulo_' + alvo] = mesmo && velho['titulo_' + alvo] ? velho['titulo_' + alvo] : await traduzir(humanize(r.name), alvo);
    item['descricao_' + alvo] = mesmo && velho['descricao_' + alvo] !== undefined ? velho['descricao_' + alvo] : await traduzir(r.description, alvo);
  }
  repos.push(item);
}

const semData = o => JSON.stringify(o.map(({ updated_at, pushed_at, stargazers_count, ...x }) => x));
const mudou = semData(repos) !== semData(antigo.repos || []) ||
  JSON.stringify(repos.map(r => [r.pushed_at, r.stargazers_count])) !== JSON.stringify((antigo.repos || []).map(r => [r.pushed_at, r.stargazers_count]));
if (mudou) {
  writeFileSync('repos.json', JSON.stringify({ atualizado: new Date().toISOString(), repos }, null, 1) + '\n');
  console.log(`repos.json atualizado: ${repos.length} repositórios`);
} else console.log('Nada mudou.');
