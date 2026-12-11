{
const S = window.SITE, C = S.contato;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

/* ---------- idioma ---------- */
let lang = store.get('lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
const T = (k, vars = {}) => (I18N[lang][k] ?? I18N.pt[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '');
const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.pt) : v;
const toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); };

function applyStatic() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = lang === 'pt' ? 'Náthally Lima Arruda — Desenvolvedora de Software' : 'Náthally Lima Arruda — Software Developer';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = T(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = T(el.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = T(el.dataset.i18nPh));
  document.querySelectorAll('[data-cv]').forEach(a => a.href = S.curriculo[lang] || S.curriculo.pt);
  if (!$('cvHero').querySelector('.ic')) $('cvHero').insertAdjacentHTML('afterbegin', icon('download'));
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
}

/* ---------- contato ---------- */
function renderContact() {
  const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(T('wa.msg'))}`;
  const list = [
    { n: 'WhatsApp', i: 'whatsapp', href: wa, txt: C.whatsappTexto },
    { n: 'E-mail', i: 'mail', href: `mailto:${C.email}`, txt: C.email },
    { n: 'LinkedIn', i: 'linkedin', href: C.linkedin, txt: 'nathally-lima-arruda' },
    { n: 'GitHub', i: 'github', href: C.github, txt: S.githubUser }
  ];
  $('social').innerHTML = list.map(c => `<a href="${esc(c.href)}" target="_blank" rel="noopener" aria-label="${esc(c.n)}" title="${esc(c.n)}">${icon(c.i)}</a>`).join('');
  $('links').innerHTML = list.map(c => `<a href="${esc(c.href)}" target="_blank" rel="noopener"><span class="ib">${icon(c.i)}</span><span><small>${esc(c.n)}</small><b>${esc(c.txt)}</b></span><span class="arrow">↗</span></a>`).join('')
    + `<div><span class="ib">${icon('pin')}</span><span><small>${esc(T('ct.loc'))}</small><b>${esc(C.cidade)}</b></span></div>`;
}
$('copyMail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(C.email); toast(`${T('ct.copied')}: ${C.email}`); }
  catch { toast(C.email); }
});
$('yr').textContent = new Date().getFullYear();

/* ---------- faixa de tecnologias ---------- */
const techItem = l => `<div class="tech"><span class="ib">${l.icon && ICONS[l.icon] ? icon(l.icon) : `<b>${esc(l.sigla || l.nome.slice(0, 2))}</b>`}</span><span>${esc(l.nome)}</span></div>`;
const once = LINGUAGENS.map(techItem).join('');
$('track').innerHTML = once + `<div style="display:contents" aria-hidden="true">${once}</div>`;

/* ---------- competências e formação ---------- */
const periodo = (a, b) => a == null ? '' : b == null ? `${a} – ${T('now')}` : a === b ? `${a}` : `${a} – ${b}`;
function renderStatic() {
  $('groups').innerHTML = HABILIDADES.map(g => `<div><h3>${esc(L(g.grupo))}</h3><div class="pills">${g.itens.map(x => `<span>${esc(L(x))}</span>`).join('')}</div></div>`).join('');
  $('idiomas').innerHTML = IDIOMAS.map(l => `<div class="lng"><span>${esc(L(l.nome))}</span><em>${esc(L(l.nivel))}</em><div class="bar"><i style="width:${Number(l.pct) || 0}%"></i></div></div>`).join('');
  $('edu').innerHTML = FORMACAO.map(f => `<li><span class="yr">${esc(periodo(f.inicio, f.fim))}</span>
    <div><h3>${esc(L(f.curso))}</h3><p>${esc(L(f.inst))}</p></div>
    <span class="badge${f.fim == null ? ' live' : ''}">${esc(T(f.fim == null ? 'ed.on' : 'ed.done'))}</span></li>`).join('');
  $('cursos').innerHTML = CURSOS.map(c => `<li>${esc(L(c.nome))}<span>${esc(c.inst)} · ${esc(c.ano)}</span></li>`).join('');
}

/* ---------- experiência ---------- */
const AREAS = ['clt', 'estagio', 'freelancer', 'faculdade'];
let expArea = 'todas', expStatus = 'todos';
function renderAreas() {
  const n = k => k === 'todas' ? EXPERIENCIAS.length : EXPERIENCIAS.filter(e => e.area === k).length;
  $('expArea').innerHTML = ['todas', ...AREAS].map(k =>
    `<button type="button" data-a="${k}" aria-pressed="${k === expArea}">${esc(k === 'todas' ? T('ex.areas') : T('area.' + k))} <small>${n(k)}</small></button>`).join('');
}
function renderExp() {
  const q = $('expQ').value.trim().toLowerCase();
  const list = EXPERIENCIAS.filter(e =>
    (expArea === 'todas' || e.area === expArea) &&
    (expStatus === 'todos' || e.status === expStatus) &&
    (!q || [e.titulo, e.empresa, e.cargo, e.tipo, e.resumo, ...(e.tags || [])].map(L).join(' ').toLowerCase().includes(q)));
  $('expCount').textContent = T('ex.count', { n: list.length, t: EXPERIENCIAS.length });
  $('cards').innerHTML = list.length ? list.map(e => `<article class="card">
    <div class="cover">${e.foto ? `<img src="${esc(e.foto)}" alt="">` : ''}<span class="area">${esc(L(e.tipo) || T('area.' + e.area))}</span></div>
    <div class="bd">
      <div class="who"><b>${esc(L(e.empresa))}</b><span>${esc(periodo(e.inicio, e.fim))}</span></div>
      <h3>${esc(L(e.titulo))}</h3>
      <div class="role">${esc(L(e.cargo))}</div>
      <p>${esc(L(e.resumo))}</p>
      <div class="foot">${(e.tags || []).map(t => `<span class="t">${esc(L(t))}</span>`).join('')}
        <span class="badge${e.status === 'andamento' ? ' live' : ''}">${esc(T('st.' + e.status))}</span></div>
    </div></article>`).join('')
    : `<p class="empty">${esc(T('ex.empty'))} <button class="btn" type="button" id="expReset" style="margin-left:8px">${esc(T('ex.reset'))}</button></p>`;
}
$('expArea').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; expArea = b.dataset.a; renderAreas(); renderExp(); });
$('expStatus').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; expStatus = b.dataset.s;
  $('expStatus').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderExp(); });
$('expQ').addEventListener('input', renderExp);
$('cards').addEventListener('click', e => { if (e.target.id !== 'expReset') return;
  expArea = 'todas'; expStatus = 'todos'; $('expQ').value = '';
  $('expStatus').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.s === 'todos'));
  renderAreas(); renderExp(); });

/* ---------- GitHub ---------- */
const LCOL = { JavaScript:'#f1e05a', TypeScript:'#3178c6', Python:'#3572a5', Java:'#b07219', 'C#':'#178600', PHP:'#4f5d95', HTML:'#e34c26', CSS:'#663399', C:'#555555', 'C++':'#f34b7d', Kotlin:'#a97bff', Dart:'#00b4ab', Shell:'#89e051', Vue:'#41b883', TeX:'#3D6117', MATLAB:'#e16737', Pascal:'#E3F171', 'Jupyter Notebook':'#da5b0b' };
const cor = l => LCOL[l] || '#C9B9AC';
let repos = [], saved = {}, fonte = '', ghLang = 'Todas', ghShown = 9;
const fmtData = d => new Date(d).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' });
const humanize = n => { const s = n.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim(); return s.charAt(0).toUpperCase() + s.slice(1); };

/* tradução automática: 1) GITHUB_TRADUCOES  2) repos.json (automação diária)  3) navegador */
let cache = {}; try { cache = JSON.parse(store.get('gh-trad-v1') || '{}'); } catch {}
const pend = new Set();
async function traduzir(texto, alvo) {
  const k = alvo + '|' + texto;
  if (cache[k] || pend.has(k)) return;
  pend.add(k);
  try {
    const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${alvo}&dt=t&q=${encodeURIComponent(texto)}`);
    const j = await r.json();
    cache[k] = (j[0] || []).map(s => s[0]).join('') || texto;
    store.set('gh-trad-v1', JSON.stringify(cache));
    clearTimeout(traduzir.t); traduzir.t = setTimeout(renderRepos, 150);
  } catch { cache[k] = texto; }
}
function info(r) {
  const m = GITHUB_TRADUCOES[r.name]?.[lang];
  if (m) return { titulo: m[0], desc: m[1] };
  const s = saved[r.name];
  if (s && s['titulo_' + lang]) return { titulo: s['titulo_' + lang], desc: s['descricao_' + lang] || r.description };
  const base = humanize(r.name), d = r.description || '';
  const tt = cache[lang + '|' + base], td = d && cache[lang + '|' + d];
  if (!tt) traduzir(base, lang);
  if (d && !td) traduzir(d, lang);
  return { titulo: tt || base, desc: td || d };
}
function renderGhLangs() {
  const c = {}; repos.forEach(r => { const l = r.language || 'Outros'; c[l] = (c[l] || 0) + 1; });
  const ls = ['Todas', ...Object.keys(c).sort((a, b) => c[b] - c[a])];
  $('ghLangs').innerHTML = ls.map(l => `<button type="button" data-l="${esc(l)}" aria-pressed="${l === ghLang}">${l === 'Todas' ? '' : `<i style="background:${esc(cor(l))}"></i>`}${esc(l === 'Todas' ? T('gh.all') : l === 'Outros' ? T('gh.other') : l)} <small>${l === 'Todas' ? repos.length : c[l]}</small></button>`).join('');
}
function renderRepos() {
  if (!repos.length) return;
  const q = $('ghQ').value.trim().toLowerCase(), s = $('ghSort').value;
  const list = repos.map(r => ({ r, i: info(r) }))
    .filter(({ r, i }) => (ghLang === 'Todas' || (r.language || 'Outros') === ghLang) &&
      (!q || [r.name, i.titulo, i.desc, r.description, ...(r.topics || [])].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => s === 'stars' ? b.r.stargazers_count - a.r.stargazers_count : s === 'name' ? a.i.titulo.localeCompare(b.i.titulo) : new Date(b.r.pushed_at || b.r.updated_at) - new Date(a.r.pushed_at || a.r.updated_at));
  $('ghCount').textContent = T('gh.count', { n: list.length, t: repos.length });
  $('repos').innerHTML = list.length ? list.slice(0, ghShown).map(({ r, i }) => `<a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
    <h3>${icon('github')}${esc(i.titulo)}</h3>${i.titulo !== r.name ? `<span class="slug">${esc(r.name)}</span>` : ''}
    <p>${esc(i.desc || T('gh.nodesc'))}</p>
    <div class="rm">${r.language ? `<span class="l"><i style="background:${esc(cor(r.language))}"></i>${esc(r.language)}</span>` : ''}
      <span>★ ${Number(r.stargazers_count) || 0}</span><span>${esc(T('gh.upd', { d: fmtData(r.pushed_at || r.updated_at) }))}</span></div></a>`).join('')
    : `<p class="empty">${esc(T('gh.none'))}</p>`;
  $('ghMore').hidden = list.length <= ghShown;
}
function renderSrc() {
  const [f, quando] = fonte.split('|');
  $('ghSrc').textContent = f === 'live' ? T('gh.live') : f === 'copia' ? T('gh.copy', { d: quando ? fmtData(quando) : '' }) : '';
}
async function loadRepos() {
  $('ghCount').textContent = T('gh.loading');
  const user = S.githubUser;
  const limpa = arr => arr.filter(r => !r.fork && !r.archived && !(S.githubOcultar || []).includes(r.name));
  let copia = null;
  try { copia = await (await fetch('repos.json', { cache: 'no-store' })).json(); (copia.repos || []).forEach(r => saved[r.name] = r); } catch {}
  try {
    const key = 'gh-' + user; let c = null;
    try { c = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch {}
    if (c && Date.now() - c.t < 30 * 60e3) repos = c.r;
    else {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw new Error(res.status);
      repos = limpa(await res.json());
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), r: repos })); } catch {}
    }
    fonte = 'live';
  } catch {
    repos = limpa(copia?.repos || []);
    fonte = repos.length ? 'copia|' + (copia.atualizado || '') : '';
  }
  renderSrc();
  if (!repos.length) { $('ghCount').textContent = ''; $('repos').innerHTML = `<p class="empty">${esc(T('gh.fail'))}</p>`; return; }
  renderGhLangs(); renderRepos();
}
$('ghLangs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ghLang = b.dataset.l; ghShown = 9; renderGhLangs(); renderRepos(); });
$('ghQ').addEventListener('input', () => { ghShown = 9; renderRepos(); });
$('ghSort').addEventListener('change', renderRepos);
$('ghMore').addEventListener('click', () => { ghShown += 9; renderRepos(); });
$('ghProfile').href = C.github;

/* ---------- tudo junto ---------- */
function renderAll() {
  applyStatic(); renderContact(); renderStatic(); renderAreas(); renderExp();
  if (repos.length) { renderGhLangs(); renderRepos(); renderSrc(); }
}
document.querySelector('.lang').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; store.set('lang', lang); renderAll();
});
renderAll();
loadRepos();
}
