/* =========================================================
   DADOS DO PORTFÓLIO — edite este arquivo para atualizar o site.
   Textos com duas línguas usam { pt: '...', en: '...' }.
   ========================================================= */

window.SITE = {
  githubUser: 'NathallyDev',          // usuário do GitHub (repositórios públicos)
  githubOcultar: [],                  // nomes de repositórios que você NÃO quer mostrar (ex.: ['0005'])
  curriculo: {
    pt: 'assets/curriculo-nathally-lima-arruda.pdf',
    en: 'assets/resume-nathally-lima-arruda.pdf'
  },
  contato: {
    whatsapp: '5562984656198',        // só números, com 55 + DDD
    whatsappTexto: '(62) 98465-6198',
    email: 'nathallylym@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nathally-lima-arruda-901235217',
    github: 'https://github.com/NathallyDev',
    cidade: 'Goiânia – GO, Brasil'
  }
};

/* Faixa de tecnologias. icon = nome em js/icons.js (vazio mostra a sigla) */
window.LINGUAGENS = [
  { nome: 'JavaScript', icon: 'javascript' },
  { nome: 'Python',     icon: 'python' },
  { nome: 'PHP',        icon: 'php' },
  { nome: 'Java',       icon: 'java' },
  { nome: 'C',          icon: 'c' },
  { nome: 'C#',         icon: '', sigla: 'C#' },
  { nome: 'HTML',       icon: 'html' },
  { nome: 'CSS',        icon: 'css' },
  { nome: 'SQL',        icon: 'mysql' },
  { nome: 'Node.js',    icon: 'node' },
  { nome: 'React',      icon: 'react' },
  { nome: 'Laravel',    icon: 'laravel' },
  { nome: 'Docker',     icon: 'docker' },
  { nome: 'Tailwind',   icon: 'tailwind' }
];

window.HABILIDADES = [
  { grupo: { pt: 'Linguagens', en: 'Languages' },                 itens: ['Java', 'JavaScript', 'Python', 'PHP', 'C', 'C#', 'SQL'] },
  { grupo: { pt: 'Front-end', en: 'Front-end' },                  itens: ['HTML', 'CSS', 'React (Vite)', 'Tailwind CSS'] },
  { grupo: { pt: 'Back-end e infraestrutura', en: 'Back-end and infrastructure' }, itens: ['Node.js', 'Laravel', 'Docker', 'Nginx', 'Postman'] },
  { grupo: { pt: 'Banco de dados', en: 'Databases' },             itens: ['MySQL', 'PostgreSQL', 'NoSQL', 'phpMyAdmin'] },
  { grupo: { pt: 'Automação industrial', en: 'Industrial automation' }, itens: ['Ladder', 'TIA Portal'] },
  { grupo: { pt: 'Conceitos', en: 'Concepts' },                   itens: [{ pt: 'Programação orientada a objetos', en: 'Object-oriented programming' }] }
];

window.IDIOMAS = [
  { nome: { pt: 'Português', en: 'Portuguese' }, nivel: { pt: 'Nativo', en: 'Native' },              pct: 100 },
  { nome: { pt: 'Inglês',    en: 'English' },    nivel: { pt: 'Intermediário', en: 'Intermediate' }, pct: 60 },
  { nome: { pt: 'Espanhol',  en: 'Spanish' },    nivel: { pt: 'Básico', en: 'Basic' },               pct: 30 },
  { nome: { pt: 'Japonês',   en: 'Japanese' },   nivel: { pt: 'Básico', en: 'Basic' },               pct: 30 }
];

window.FORMACAO = [
  { curso: { pt: 'Bacharelado em Ciência da Computação', en: 'B.Sc. in Computer Science' },
    inst: 'UNIALFA – Campus Perimetral', inicio: 2025, fim: null },
  { curso: { pt: 'Bacharelado em Engenharia Elétrica', en: 'B.Sc. in Electrical Engineering' },
    inst: { pt: 'Instituto Federal de Goiás – Campus Goiânia', en: 'Federal Institute of Goiás (IFG) – Goiânia Campus' }, inicio: 2022, fim: null },
  { curso: { pt: 'Técnico em Manutenção e Suporte em Informática', en: 'Technical degree in IT Maintenance and Support' },
    inst: 'Faculdade SENAI Fatesg', inicio: 2022, fim: 2023 }
];

window.CURSOS = [
  { nome: 'Tailwind CSS', inst: 'Alura', ano: 2024 },
  { nome: { pt: 'PHP: criando sua aplicação', en: 'PHP: building your application' }, inst: 'Alura', ano: 2024 },
  { nome: { pt: 'JavaScript: implementando CRUD', en: 'JavaScript: implementing CRUD' }, inst: 'Alura', ano: 2024 },
  { nome: { pt: 'JavaScript: evoluindo a sua aplicação ES6+', en: 'JavaScript: evolving your app with ES6+' }, inst: 'Alura', ano: 2024 },
  { nome: { pt: 'JavaScript: entendendo promises e async/await', en: 'JavaScript: understanding promises and async/await' }, inst: 'Alura', ano: 2024 },
  { nome: { pt: 'Node.js e terminal', en: 'Node.js and the terminal' }, inst: 'Alura', ano: 2024 }
];

/* EXPERIÊNCIA E PROJETOS
   area:   'clt' (Carteira assinada) | 'estagio' | 'freelancer' | 'faculdade'
   status: 'andamento' | 'finalizado'
   fim:    null = atual
   foto:   imagem em assets/projetos/ (vazio = capa gerada automaticamente) */
const IFG = { pt: 'IFG – Campus Goiânia', en: 'IFG – Goiânia Campus' };
const PESQ = { pt: 'Pesquisadora', en: 'Researcher' };
const IC = { pt: 'Iniciação científica', en: 'Undergraduate research' };

window.EXPERIENCIAS = [
  {
    titulo: { pt: 'Sistemas de automação para armazéns', en: 'Warehouse automation systems' },
    empresa: 'Partnner Automação Industrial', cargo: { pt: 'Assistente de Software', en: 'Software Assistant' },
    area: 'clt', status: 'andamento', inicio: 2025, fim: null,
    resumo: { pt: 'Desenvolvimento de sistemas de automação industrial para análise e monitoramento de armazéns, com aplicações backend em Node.js e Docker e programação Ladder para controle e supervisão de processos.',
              en: 'Industrial automation systems for warehouse analysis and monitoring, with Node.js and Docker back-end services and Ladder programming for process control and supervision.' },
    tags: ['Node.js', 'Docker', 'Ladder'], foto: 'assets/projetos/partnner-armazens.svg'
  },
  {
    titulo: { pt: 'Aplicativo Android com IA para hotspots em painéis solares', en: 'AI Android app for hotspots in solar panels' },
    empresa: IFG, cargo: PESQ, tipo: IC,
    area: 'faculdade', status: 'andamento', inicio: 2026, fim: 2027,
    resumo: { pt: 'Aplicativo Android com inteligência artificial para detectar hotspots em painéis solares fotovoltaicos.',
              en: 'Android app that uses artificial intelligence to detect hotspots in photovoltaic solar panels.' },
    tags: ['Android', { pt: 'Inteligência artificial', en: 'Artificial intelligence' }, { pt: 'Energia solar', en: 'Solar energy' }], foto: 'assets/projetos/app-hotspots-solares.svg'
  },
  {
    titulo: { pt: 'Aplicativos Android para automação e monitoramento', en: 'Android apps for automation and monitoring' },
    empresa: 'Eletro Transol', cargo: { pt: 'Desenvolvedora', en: 'Developer' },
    area: 'freelancer', status: 'finalizado', inicio: 2026, fim: 2026,
    resumo: { pt: 'Aplicativos Android para automação e monitoramento de sistemas, com integração a APIs e foco em desempenho e usabilidade para coleta, visualização e gestão de dados em tempo real.',
              en: 'Android apps for system automation and monitoring, integrated with APIs and focused on performance and usability for real-time data collection, visualization and management.' },
    tags: ['Android', 'APIs', { pt: 'Tempo real', en: 'Real time' }], foto: 'assets/projetos/eletro-transol.svg'
  },
  {
    titulo: { pt: 'Termografia infravermelha na detecção de anomalias elétricas', en: 'Infrared thermography for detecting electrical anomalies' },
    empresa: IFG, cargo: PESQ, tipo: IC,
    area: 'faculdade', status: 'finalizado', inicio: 2025, fim: 2026,
    resumo: { pt: 'Aplicação da termografia infravermelha na detecção de anomalias elétricas em instituições de ensino.',
              en: 'Applying infrared thermography to detect electrical anomalies in educational institutions.' },
    tags: [{ pt: 'Termografia', en: 'Thermography' }, { pt: 'Instalações elétricas', en: 'Electrical installations' }], foto: 'assets/projetos/termografia.svg'
  },
  {
    titulo: { pt: 'Site institucional FioTeck', en: 'FioTeck company website' },
    empresa: 'FioTeck', cargo: { pt: 'Desenvolvedora web', en: 'Web developer' },
    area: 'freelancer', status: 'finalizado', inicio: 2026, fim: 2026,
    resumo: { pt: 'Criação do site institucional da empresa FioTeck.', en: 'Design and development of the FioTeck company website.' },
    tags: [{ pt: 'Site institucional', en: 'Company website' }], foto: 'assets/projetos/fioteck-site.svg'
  },
  {
    titulo: { pt: 'Sistemas web com PHP e JavaScript', en: 'Web systems with PHP and JavaScript' },
    empresa: 'Pequi Tech', cargo: { pt: 'Programadora de sistemas de aplicativos', en: 'Application systems programmer' },
    area: 'clt', status: 'finalizado', inicio: 2024, fim: 2025,
    resumo: { pt: 'Desenvolvimento de sistemas web com PHP, JavaScript, HTML e CSS, com entrega de soluções completas e aplicação de boas práticas.',
              en: 'Built web systems with PHP, JavaScript, HTML and CSS, delivering complete solutions and applying good development practices.' },
    tags: ['PHP', 'JavaScript', 'HTML', 'CSS'], foto: 'assets/projetos/pequi-tech.svg'
  },
  {
    titulo: 'I4Energy',
    empresa: IFG, cargo: { pt: 'Pesquisadora · programadora PHP', en: 'Researcher · PHP developer' }, tipo: IC,
    area: 'faculdade', status: 'finalizado', inicio: 2024, fim: 2024,
    resumo: { pt: 'Desenvolvimento do backend do site do projeto em PHP.', en: 'Built the back-end of the project website in PHP.' },
    tags: ['PHP', 'Backend', { pt: 'Energia', en: 'Energy' }], foto: 'assets/projetos/i4energy.svg'
  },
  {
    titulo: { pt: 'Site institucional e automações em Python', en: 'Company website and Python automations' },
    empresa: 'AGS Manutenção de Aeronaves', cargo: { pt: 'Estagiária em Engenharia', en: 'Engineering intern' },
    area: 'estagio', status: 'finalizado', inicio: 2023, fim: 2024,
    resumo: { pt: 'Website institucional com foco em performance, usabilidade e SEO, e aplicações desktop em Python para aumentar a produtividade e reduzir falhas operacionais.',
              en: 'Company website focused on performance, usability and SEO, plus Python desktop applications to increase productivity and reduce operational failures.' },
    tags: ['Python', 'SEO', 'Desktop'], foto: 'assets/projetos/ags-aeronaves.svg'
  },
  {
    titulo: 'Steam4 Girls',
    empresa: IFG, cargo: PESQ, tipo: { pt: 'Projeto de extensão', en: 'Outreach project' },
    area: 'faculdade', status: 'finalizado', inicio: 2023, fim: 2024,
    resumo: { pt: 'Projeto de meninas para meninas: ensinei robótica a alunas de escolas públicas, com projetos em Arduino, lógica de programação e ArduBlock.',
              en: 'A project by girls, for girls: I taught robotics to public school students through Arduino projects, programming logic and ArduBlock.' },
    tags: [{ pt: 'Robótica', en: 'Robotics' }, 'Arduino', 'ArduBlock', { pt: 'Ensino', en: 'Teaching' }], foto: 'assets/projetos/steam4girls.svg'
  }
];

/* TRADUÇÕES DOS REPOSITÓRIOS DO GITHUB
   Têm prioridade sobre a tradução automática. Repositórios que não estão aqui
   são traduzidos sozinhos (pela automação diária e, se preciso, no navegador). */
window.GITHUB_TRADUCOES = {
  'NathallyDev': { pt: ['Perfil do GitHub', 'Arquivos de configuração do meu perfil do GitHub.'], en: ['GitHub profile', 'Config files for my GitHub profile.'] },
  'voltage-drop-calculator': { pt: ['Calculadora de queda de tensão', 'Simulador de circuito RLC série.'], en: ['Voltage drop calculator', 'Series RLC circuit simulator.'] },
  'calculator-app': { pt: ['Calculadora', 'Aplicativo desktop para resolver operações básicas de uma calculadora.'], en: ['Calculator app', 'Desktop application for solving basic operations on a calculator.'] },
  'claude-code': { pt: ['Claude Code', 'Claude Code.'], en: ['Claude Code', 'Claude Code.'] },
  'filtro-Chebyshev': { pt: ['Filtro Chebyshev', 'Script Python para redução de ruído em sinais de áudio utilizando o filtro IIR Chebyshev Tipo II como técnica principal.'], en: ['Chebyshev filter', 'Python script for noise reduction in audio signals using a Type II Chebyshev IIR filter as the main technique.'] },
  'drone-project': { pt: ['Projeto de drone', 'Simulação de start automático de um braço de drone.'], en: ['Drone project', 'Simulation of the automatic start of a drone arm.'] },
  'prometheus-grafana': { pt: ['Prometheus e Grafana', 'Monitoramento de uma aplicação com Grafana e Prometheus.'], en: ['Prometheus and Grafana', 'Monitoring an application using Grafana and Prometheus.'] },
  'AluraPlus-Website': { pt: ['Site AluraPlus', 'Site onepage de uma plataforma de cursos online voltada a desenvolvimento e aplicações em geral.'], en: ['AluraPlus website', 'One-page website for an online course platform focused on development and applications in general.'] },
  'Memoteca-Website': { pt: ['Site Memoteca', 'Organizador de pensamentos e frases: permite cadastrar, listar, editar e excluir pensamentos, com conteúdo e autoria.'], en: ['Memoteca website', 'A thought and quote organizer to register, list, edit and delete thoughts, including content and authorship.'] },
  'Florist-Website': { pt: ['Site de floricultura', 'Site de uma floricultura para fins comerciais.'], en: ['Florist website', 'Website of a flower shop for commercial purposes.'] },
  'Portfolio': { pt: ['Portfólio', 'Meu site de portfólio pessoal, com tudo sobre mim como desenvolvedora.'], en: ['Portfolio', 'My personal portfolio website, showcasing everything about me as a developer.'] },
  'Data-Science': { pt: ['Ciência de dados', 'Revisão de Data Science.'], en: ['Data science', 'Data Science review.'] },
  'snake-game': { pt: ['Jogo da cobrinha', 'Jogo da cobrinha adaptado para a web.'], en: ['Snake game', 'Snake game adapted for the web.'] },
  'automated-spreadsheets': { pt: ['Planilhas automatizadas', 'Pega dados de uma planilha do Excel e os junta em células de uma nova planilha, pronta para imprimir etiquetas automaticamente.'], en: ['Automated spreadsheets', 'Takes data from an Excel spreadsheet and concatenates it into cells of a new spreadsheet, ready to print labels automatically.'] },
  'Voltage_Meter': { pt: ['Medidor de tensão', 'Geração de gráficos e relatório em PDF usando o microcontrolador Arduino.'], en: ['Voltage meter', 'Graph plotting and PDF report generation using an Arduino microcontroller.'] },
  'Estagio-Target-Sistemas': { pt: ['Estágio Target Sistemas', 'Soluções para as questões do processo seletivo da Target Sistemas.'], en: ['Target Sistemas internship', 'Solutions to the Target Sistemas selection process questions.'] },
  'noughts-and-crosses': { pt: ['Jogo da velha', 'A versão clássica do jogo da velha.'], en: ['Noughts and crosses', 'The classic version of the noughts and crosses game.'] }
};
