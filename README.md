# Portfólio — Náthally Lima Arruda

Site onepage em HTML, CSS e JavaScript puros (sem build, sem dependências).

## Estrutura

```
index.html                 página
css/style.css              visual (cores no topo do arquivo, em :root)
js/data.js                 ← TODO O CONTEÚDO (em PT e EN): edite aqui
js/i18n.js                 textos fixos da página em português e inglês
js/main.js                 lógica (idioma, filtros, GitHub, tradução)
js/icons.js                ícones (Simple Icons, licença CC0)
assets/curriculo-nathally-lima-arruda.pdf   currículo em português (botão com o site em PT)
assets/resume-nathally-lima-arruda.pdf      currículo em inglês (botão com o site em EN)
assets/projetos/           ilustrações dos projetos (SVG)
assets/avatar.jpg         seu avatar (topo do site); favicon.png é o rosto recortado
curriculo/                 fontes dos currículos (curriculo.html e resume.html)
repos.json                 repositórios com traduções PT/EN (atualizado sozinho)
.github/                   automação diária que atualiza e traduz o repos.json
```

## Como editar

- **Experiências e projetos:** `js/data.js`, lista `EXPERIENCIAS`.
  - `area`: `clt` (Carteira assinada), `estagio`, `freelancer` ou `faculdade`
  - `status`: `andamento` ou `finalizado`
  - `fim: null` mostra "atual"
  - `foto`: ex. `'assets/projetos/steam4girls.svg'` (pode ser .svg, .jpg ou .png)
  - textos em duas línguas: `{ pt: '...', en: '...' }`
- **Esconder um repositório do GitHub:** adicione o nome em `githubOcultar` no `js/data.js`.
  Forks e repositórios arquivados já ficam de fora.

## Cores

A paleta foi tirada do avatar e fica no topo de `css/style.css`:
cobre `#B55A2E`, ruivo escuro `#8A3A1C`, ouro `#C6A46A`, hera `#6F7D3F`, hera escura `#2B2E1D`,
estante `#2B1B12`, espresso `#19110C`, creme `#F6EFE9`, pele `#E8DCD2`, taupe `#6E5A4E` e branco.

## Idioma

O botão PT/EN no topo troca o site inteiro. A escolha fica salva no navegador do visitante;
na primeira visita o site usa a língua do navegador.

## Repositórios do GitHub (automático)

O site busca seus repositórios **públicos** direto da API do GitHub toda vez que alguém abre a página.
Não precisa de token nem senha. Se o GitHub limitar as consultas (60 por hora por visitante),
o site usa o `repos.json`, que a automação em `.github/workflows/atualizar-repos.yml` atualiza todo dia.

**Tradução dos repositórios:** os nomes e descrições aparecem em português ou inglês conforme o idioma do site.
A ordem de prioridade é: (1) `GITHUB_TRADUCOES` em `js/data.js`, que você pode ajustar à mão;
(2) a tradução que a automação diária grava no `repos.json`; (3) tradução automática no navegador,
para um repositório que você acabou de criar.

Para a automação poder salvar o arquivo: no repositório, vá em
**Settings → Actions → General → Workflow permissions** e marque **Read and write permissions**.

## Publicar de graça no GitHub Pages

1. Crie um repositório (ex.: `portfolio`) e envie todos os arquivos desta pasta, incluindo as pastas ocultas `.github` e o arquivo `.nojekyll`.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em 1–2 minutos o site fica em `https://nathallydev.github.io/portfolio/`.

Dica: se o repositório se chamar `NathallyDev.github.io`, o endereço fica `https://nathallydev.github.io/`.

Também funciona arrastando a pasta no **Netlify Drop** (app.netlify.com/drop) ou importando o repositório na **Vercel**.

## Atualizar o currículo

Edite `curriculo/curriculo.html` (ou `resume.html` para o inglês), abra no Chrome, `Ctrl+P` → **Salvar como PDF**
(margens: padrão, sem cabeçalho e rodapé) e substitua o PDF correspondente em `assets/`.
