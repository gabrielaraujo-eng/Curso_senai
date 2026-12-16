const base='https://github.com/gabrielaraujo-eng/Curso_senai/tree/main/';
const data={terms:[
  {id:'termo-1',title:'1º Termo',status:'Fundamentos',description:'Base de programação, requisitos, sistemas operacionais, redes e IoT.',areas:[
    {id:'logica',title:'Lógica de Programação',summary:'Raciocínio algorítmico, Python, estruturas de controle, funções, interfaces gráficas e avaliações.',tags:['Python','Haskell','algoritmos'],path:'1_termo/LOGICA_PROGRAMACAO/',readme:'README.md',topics:[
      ['fundamentos','Fundamentos','Algoritmos, variáveis, tipos de dados (`int`, `float`, `str`, `bool`) e operadores.'],
      ['entrada-saida','Entrada e saída','Leitura com `input()` e apresentação de resultados com `print()`.'],
      ['condicoes','Condições','Uso de `if`, `elif` e `else` para decisões.'],
      ['repeticoes','Repetições','Uso de `for`, `while`, `range()`, `break` e `continue`.'],
      ['colecoes','Coleções','Listas, tuplas e dicionários.'],
      ['funcoes','Funções','Criação de rotinas com `def` e retorno com `return`.'],
      ['codigo-limpo','Código limpo','Nomes significativos, funções pequenas, comentários de contexto e PEP 8.'],
      ['interfaces-graficas','Interfaces gráficas','Tkinter, `ttk`, `pack`, `grid`, `Label`, `Button`, `Entry` e `messagebox`.'],
      ['atividades-python-haskell','Atividades complementares','Exercícios em Python e Haskell, incluindo funções, recursão, condições e programação funcional.'],
      ['projetos-e-provas','Projetos e provas','Projetos de biblioteca, elevador e cancelamento de compras, além de listas formativas e somativas.']
    ]},
    {id:'requisitos',title:'Levantamento de Requisitos',summary:'Necessidades, requisitos funcionais e não funcionais, elicitação, UML, especificação e prototipação.',tags:['UML','documentação','protótipos'],path:'1_termo/LEVANTAMENtO_REQUISITOS/',readme:'README.md',topics:[
      ['requisitos-funcionais','Requisitos funcionais','Descrever as funções, serviços e comportamentos que o sistema deve oferecer.'],
      ['requisitos-nao-funcionais','Requisitos não funcionais','Definir qualidade, segurança, desempenho, usabilidade, compatibilidade e restrições.'],
      ['elicitacao','Elicitação','Utilizar entrevistas e brainstorming para compreender o negócio e as necessidades dos stakeholders.'],
      ['modelagem-uml','Modelagem UML','Representar atores, processos e interações com casos de uso, atividades e sequências UML.'],
      ['especificacao','Especificação','Organizar escopo, requisitos RF/RNF, regras e diagramas em um documento técnico.'],
      ['validacao','Validação','Conferir se os requisitos são claros, completos, consistentes e verificáveis.'],
      ['prototipacao','Prototipação','Criar wireframes de baixa fidelidade e protótipos visuais de alta fidelidade para reduzir retrabalho.']
    ]},
    {id:'sistemas',title:'Sistemas Operacionais',summary:'Processos, memória, arquivos, comandos, permissões, segurança e administração de ambientes.',tags:['Windows','Linux','infraestrutura'],path:'1_termo/SISTEMAS_OPERACIONAIS/',readme:'README.md',topics:[
      ['processos-threads','Processos e threads','Estados de processos, escalonamento, concorrência e execução de tarefas.'],
      ['memoria','Memória','Memória virtual, paginação, segmentação e alocação dinâmica.'],
      ['arquivos','Arquivos','Diretórios, permissões, metadados, journaling e organização do armazenamento.'],
      ['entrada-saida','Entrada e saída','Drivers, interrupções, buffering e spooling.'],
      ['windows','Windows','PowerShell/CMD, processos, serviços, rede, permissões, UAC, Defender e BitLocker.'],
      ['linux','Linux','Bash, processos, `systemctl`, permissões POSIX, `sudo`, `apt`, `ufw` e logs.'],
      ['seguranca','Segurança','Malware, exploits, menor privilégio, firewall, hardening, atualizações e auditoria.'],
      ['atividades-e-registros','Atividades e registros','Folhas de atividades, avaliações, relatórios técnicos e certificados disponíveis na pasta `SOP/`.']
    ]},
    {id:'iot',title:'Arquitetura de Redes e IoT',summary:'Infraestrutura de redes, dispositivos embarcados e comunicação entre sensores, atuadores e serviços.',tags:['Arduino','ESP32','MQTT'],path:'1_termo/ARQUITETURA_IOT/',readme:'README.md',topics:[
      ['ativos-rede','Ativos de rede','Função de switches, roteadores, pontos de acesso e modems.'],
      ['passivos-rede','Passivos de rede','Cabos, racks, patch panels, calhas e conectores como suporte físico da transmissão.'],
      ['cabeamento-rj45','Cabeamento e RJ45','Conector RJ45 e noções de padrões EIA/TIA 568A e 568B.'],
      ['arduino','Arduino','Uso de microcontroladores para prototipação e automação.'],
      ['esp32','ESP32','Microcontrolador com Wi-Fi 2,4 GHz e Bluetooth, incluindo comunicação serial e drivers.'],
      ['sensores','Sensores','Leitura de grandezas físicas com sensores analógicos e digitais, como LDR, DHT, PIR e ultrassônico.'],
      ['atuadores','Atuadores','Acionamento de LEDs, buzzers, servomotores e relés.'],
      ['mqtt','MQTT','Comunicação leve no modelo Publish/Subscribe com broker, tópicos, publicação e inscrição.']
    ]}
  ]},
  {id:'termo-2',title:'2º Termo',status:'Concluído',description:'Programação aplicada, persistência, banco de dados, interfaces e projetos.',areas:[
    {id:'backend',title:'Back-end',summary:'JavaScript, Node.js, módulos, arquivos, JSON, persistência, CRUD/READ, testes e POO.',tags:['JavaScript','Node.js','JSON'],path:'2_termo/BACKEND/',readme:'README.md',topics:[
      ['javascript-node','JavaScript e Node.js','Primeiros programas, variáveis, operações e saída no Node.js; strings, IMC e entrada de dados.'],
      ['funcoes-modulos','Funções, módulos e npm','Atividades, exercícios, dependências e organização de responsabilidades em arquivos.'],
      ['arquivos-json','Arquivos JSON','Leitura, gravação e persistência em arquivos JSON nas aulas 13 e 14.'],
      ['read-testes','READ e testes','Projeto READ, laboratório de leitura, testes e relatórios.'],
      ['javascript-evolution','JavaScript Evolution','Aula 20 com 20 exercícios e sistema de estoque persistido em JSON.'],
      ['desafios','Desafios aplicados','Desafios avançados de produção, estoque e manutenção.'],
      ['crud-somativas','Somativas e recuperação','Exercícios sobre produção, compra, qualidade, temperatura, ciclos, medições, estoque, eficiência e manutenção.'],
      ['poo-relacionamentos','POO e relacionamentos','Associação, agregação, composição, relacionamentos entre objetos e orientação a objetos.'],
      ['dart','Atividade complementar em DART','Projeto introdutório em DART registrado na pasta de atividades complementares.']
    ]},
    {id:'banco',title:'Banco de Dados',summary:'Modelagem relacional, SQL, dicionário de dados, transações e integridade referencial.',tags:['MER','DER','SQL','MySQL'],path:'2_termo/BANCO_DADOS/',readme:'README_BANCO_DADOS.md',topics:[
      ['configuracao','Introdução e configuração','Introdução, configuração e modelo conceitual do SmartCoffee.'],
      ['mer-der','MER e DER','Modelagem entidade-relacionamento, diagrama entidade-relacionamento e cardinalidade.'],
      ['dicionario-modelo','Dicionário e modelos','Dicionário de dados e modelos SmartCoffee e Hotel.'],
      ['ddl','DDL','Criação da estrutura física do banco de dados.'],
      ['dml','DML','Inserção, alteração, exclusão e desafios com comandos SQL.'],
      ['dql','DQL','Filtros, ordenação e consultas.'],
      ['tcl-integridade','TCL e integridade','Transações, chaves, restrições e integridade referencial.'],
      ['biblioteca-senai','Biblioteca SENAI','Revisão com DDL, DML, DQL, chaves e empréstimos.'],
      ['avaliacoes-recuperacao','Avaliações e recuperação','Oficina de Veículos, Banco de Dados 360 e recuperação RetroGame.']
    ]},
    {id:'lima',title:'LIMA — Linguagens de Marcação',summary:'HTML5, CSS3, semântica, tipografia, wireframes, Figma, identidade visual e responsividade.',tags:['HTML5','CSS3','Figma'],path:'2_termo/LIMA/',readme:'README_LIMA.md',topics:[
      ['html-inicial','HTML inicial','Primeiras páginas HTML e exercícios iniciais.'],
      ['paginas-equipe','Páginas e equipe','Primeira página web e página de equipe.'],
      ['informacoes-imagens','Informações e imagens','Organização de informações e imagens.'],
      ['semantica-tipografia','Semântica e tipografia','HTML semântico, tipografia, layout e currículo.'],
      ['css-seletores','CSS e seletores','CSS inline, interno e externo e seletores.'],
      ['listas-links','Listas e links','Listas HTML e links de suporte.'],
      ['wireframes-figma','Wireframes e Figma','Wireframes, Figma e identidade visual.'],
      ['smartcoffee','SmartCoffee','Página do SmartCoffee.'],
      ['devsolutions','DevSolutions','Páginas de início, equipe, memes e imagens.'],
      ['avaliacoes-techfest','Avaliações e TechFest','Página avaliativa, Nostalgia Play e recuperação TechFest com navegação e programação.']
    ]},
    {id:'projetos',title:'Projetos integradores',summary:'Páginas, jogos, protótipos, trabalhos em grupo e versões sucessivas.',tags:['HTML','CSS','JavaScript','projetos'],path:'2_termo/PROJETOS/',readme:'README_PROJETOS.md',topics:[
      ['aulas-prototipos','Aulas e protótipos','Imagens, slogan, protótipo, páginas de teste e site do projeto em grupo.'],
      ['smartcoffee-projeto','SmartCoffee','Página do SmartCoffee desenvolvida no percurso de projetos.'],
      ['projetos-individuais','Projetos individuais','5hNoBanheiro, RPG, SuperMauricio, cassino, chess, clicker, jaco, primeiraPessoa, probabilidade e tower.'],
      ['versoes-testes','Versões e testes','Mudanças de interface, mecânicas, organização de código, testes e tentativas sucessivas.'],
      ['competencias-projeto','Competências praticadas','Levantamento de ideias, páginas e scripts, prototipação, identidade visual, jogos, responsividade, colaboração e versionamento.']
    ]}
  ]}
]};

const el=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const allAreas=()=>data.terms.flatMap(term=>term.areas.map(area=>({...area,term})));
const findTerm=id=>data.terms.find(term=>term.id===id);
const findArea=(term,id)=>term?.areas.find(area=>area.id===id);
const findTopic=(area,id)=>area?.topics.map(([slug,title,summary])=>({slug,title,summary})).find(topic=>topic.slug===id);
const pathFor=(term,area,topic)=>`#${term.id}/${area.id}${topic?`/${topic.slug}`:''}`;
const githubPath=path=>base+path;

function breadcrumbs(items){
  el('breadcrumbs').innerHTML=items.map((item,index)=>index<items.length-1?`<a href="${item.href||'#'}">${esc(item.label)}</a><span aria-hidden="true">/</span>`:`<span aria-current="page">${esc(item.label)}</span>`).join('');
}
function renderTree(current=''){
  el('tree').innerHTML=data.terms.map(term=>`<section class="tree-group"><a class="tree-label tree-term" data-go="${term.id}" href="#${term.id}">${esc(term.title)} <span>${esc(term.status)}</span></a><div class="tree-areas">${term.areas.map(area=>`<div class="tree-area"><a class="tree-link" data-go="${term.id}/${area.id}" href="#${term.id}/${area.id}">${esc(area.title)}</a><div class="tree-topics">${area.topics.map(([slug,title])=>`<a class="tree-topic" data-go="${term.id}/${area.id}/${slug}" href="#${term.id}/${area.id}/${slug}">${esc(title)}</a>`).join('')}</div></div>`).join('')}</div></section>`).join('');
  document.querySelectorAll('[data-go]').forEach(node=>node.classList.toggle('active',node.dataset.go===current));
}
function card(term,area){return `<article class="card"><span class="eyebrow">${esc(term.title)}</span><h3><a href="${pathFor(term,area)}">${esc(area.title)}</a></h3><p>${esc(area.summary)}</p><div class="meta">${area.tags.map(tag=>`<span class="tag">${esc(tag)}</span>`).join('')}</div><a class="text-link" href="${pathFor(term,area)}">Ver disciplina e conteúdos →</a></article>`}
function home(){
  breadcrumbs([{label:'Formação acadêmica'}]);
  el('view').innerHTML=`<div class="hero"><span class="eyebrow">Curso Técnico em Desenvolvimento de Sistemas</span><h1>Uma formação registrada como documentação.</h1><p>Explore termos, disciplinas, assuntos, atividades e projetos desenvolvidos por Gabriel Lúcio de Araújo no SENAI. Cada assunto tem uma rota própria para facilitar estudo, revisão e acesso direto ao acervo real.</p><div class="hero-actions"><a class="button primary" href="#termo-1">Começar pelo 1º Termo</a><a class="button" href="#termo-2">Abrir o 2º Termo</a><a class="button" href="${base}">Abrir acervo no GitHub ↗</a></div></div><div class="section-head"><h2>Trajetória acadêmica</h2><span class="muted">${data.terms.length} termos · ${allAreas().length} disciplinas</span></div><div class="term-grid">${data.terms.map(term=>`<article class="card term-card"><span class="eyebrow">${esc(term.status)}</span><h3><a href="#${term.id}">${esc(term.title)}</a></h3><p>${esc(term.description)}</p><div class="meta">${term.areas.map(area=>`<span class="tag">${esc(area.title)}</span>`).join('')}</div><a class="text-link" href="#${term.id}">Explorar termo →</a></article>`).join('')}</div>`;
}
function termView(term){
  breadcrumbs([{label:'Formação acadêmica',href:'#'},{label:term.title}]);
  el('view').innerHTML=`<div class="detail"><span class="eyebrow">${esc(term.status)}</span><h1>${esc(term.title)}</h1><p class="lead">${esc(term.description)}</p><div class="section-head"><h2>Disciplinas registradas</h2><span class="muted">${term.areas.length} disciplinas</span></div><div class="term-grid">${term.areas.map(area=>card(term,area)).join('')}</div></div>`;
}
function areaView(term,area){
  breadcrumbs([{label:'Formação acadêmica',href:'#'},{label:term.title,href:`#${term.id}`},{label:area.title}]);
  el('view').innerHTML=`<div class="detail"><span class="eyebrow">${esc(term.title)} · disciplina</span><h1>${esc(area.title)}</h1><p class="lead">${esc(area.summary)}</p><div class="detail-grid"><article><div class="section-head compact"><h2>Conteúdos e assuntos</h2><span class="muted">${area.topics.length} registros</span></div><div class="topic-list">${area.topics.map(([slug,title,summary],i)=>`<a class="topic-row" href="${pathFor(term,area,{slug})}"><span class="topic-number">${String(i+1).padStart(2,'0')}</span><span><strong>${esc(title)}</strong><small>${esc(summary)}</small></span><span aria-hidden="true">→</span></a>`).join('')}</div></article><aside><h2>Referências</h2><div class="meta">${area.tags.map(tag=>`<span class="tag">${esc(tag)}</span>`).join('')}</div><div class="resource-list"><a href="${githubPath(area.path)}">Abrir pasta da disciplina ↗</a><a href="${githubPath(area.path+area.readme)}">Abrir README da disciplina ↗</a></div></aside></div></div>`;
}
function topicView(term,area,topic){
  const topics=area.topics.map(([slug,title,summary])=>({slug,title,summary}));
  const index=topics.findIndex(item=>item.slug===topic.slug); const previous=topics[index-1]; const next=topics[index+1];
  breadcrumbs([{label:'Formação acadêmica',href:'#'},{label:term.title,href:`#${term.id}`},{label:area.title,href:`#${term.id}/${area.id}`},{label:topic.title}]);
  el('view').innerHTML=`<div class="detail topic-detail"><span class="eyebrow">${esc(area.title)} · assunto ${index+1} de ${topics.length}</span><h1>${esc(topic.title)}</h1><p class="lead">${esc(topic.summary)}</p><div class="detail-grid"><article><h2>Registro do conteúdo</h2><p>${esc(topic.summary)}</p><p class="muted">Este assunto está documentado no README e no acervo da disciplina. Use os caminhos abaixo para consultar os materiais reais relacionados a este registro.</p><div class="resource-list"><a href="${githubPath(area.path+area.readme)}#${topic.slug}">Consultar registro no README ↗</a><a href="${githubPath(area.path)}">Abrir pasta da disciplina ↗</a></div></article><aside><h2>Navegação do conteúdo</h2><div class="topic-progress"><span style="width:${((index+1)/topics.length)*100}%"></span></div><p class="muted">${index+1} de ${topics.length}</p><a class="button full" href="#${term.id}/${area.id}">Índice da disciplina</a></aside></div><nav class="content-nav" aria-label="Conteúdos relacionados">${previous?`<a href="${pathFor(term,area,previous)}"><small>Anterior</small><strong>← ${esc(previous.title)}</strong></a>`:'<span></span>'}${next?`<a class="next" href="${pathFor(term,area,next)}"><small>Próximo</small><strong>${esc(next.title)} →</strong></a>`:'<span></span>'}</nav></div>`;
}
function search(query){
  const needle=query.trim().toLowerCase();
  const results=[];
  data.terms.forEach(term=>term.areas.forEach(area=>area.topics.forEach(([slug,title,summary])=>{const hay=[term.title,area.title,area.summary,area.tags.join(' '),title,summary].join(' ').toLowerCase();if(hay.includes(needle))results.push({term,area,slug,title,summary})})));
  breadcrumbs([{label:'Formação acadêmica',href:'#'},{label:'Pesquisa'}]);
  el('view').innerHTML=`<div class="search-results"><span class="eyebrow">Pesquisa global</span><h1>Resultados para “${esc(query)}”</h1><p class="muted">${results.length} assunto(s) encontrado(s) em disciplinas e termos.</p><div class="result-list">${results.map(result=>`<a class="card result-card" href="${pathFor(result.term,result.area,{slug:result.slug})}"><span class="eyebrow">${esc(result.term.title)} · ${esc(result.area.title)}</span><h3>${esc(result.title)}</h3><p>${esc(result.summary)}</p><span class="text-link">Abrir assunto →</span></a>`).join('')||'<div class="empty">Nenhum conteúdo correspondeu à busca. Tente o nome de uma disciplina, assunto, tecnologia ou projeto.</div>'}</div></div>`;
}
function closeMenu(){el('sidebar').classList.remove('open');el('scrim').classList.remove('show')}
function render(){
  const raw=decodeURIComponent(location.hash.slice(1));
  if(!raw){renderTree('');home();return}
  if(raw.startsWith('search/')){renderTree('');search(raw.slice(7));return}
  const [termId,areaId,topicId]=raw.split('/'); const term=findTerm(termId);
  if(!term){renderTree('');home();return}
  const area=findArea(term,areaId);
  if(!area){renderTree(term.id);termView(term);return}
  if(!topicId){renderTree(`${term.id}/${area.id}`);areaView(term,area);return}
  const topic=findTopic(area,topicId);
  if(!topic){renderTree(`${term.id}/${area.id}`);areaView(term,area);return}
  renderTree(raw);topicView(term,area,topic);
  closeMenu();
}

el('search').addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target.value.trim())location.hash=`search/${encodeURIComponent(event.target.value.trim())}`});
el('themeToggle').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=dark?'':'dark';localStorage.setItem('formation-theme',dark?'light':'dark')});
if(localStorage.getItem('formation-theme')==='dark')document.documentElement.dataset.theme='dark';
el('menuToggle').addEventListener('click',()=>{el('sidebar').classList.add('open');el('scrim').classList.add('show')});
el('closeMenu').addEventListener('click',closeMenu);el('scrim').addEventListener('click',closeMenu);window.addEventListener('hashchange',render);render();
