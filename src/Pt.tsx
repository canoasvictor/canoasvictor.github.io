import { Avatar } from './Avatar'
export default function Pt(){return <>

<a className="skip" href="#principal">Pular para o conteúdo</a>
<header><div className="wrap bar">
<a className="logo" href="#top" aria-label="Victor Canoas"><svg viewBox="0 0 60 34" aria-hidden="true"><path fill="currentColor" d="M0 1h10l9 20L29 1h10L23 33h-8zM60 1l-4 9h-7a7 7 0 0 0 0 14h11l-4 9h-7a16 16 0 0 1 0-32z"/></svg></a>
<nav id="nav"><a href="#projetos">Projetos</a><a href="#soc">Painel SOC</a><a href="#relatorios">Relatórios</a><a href="#sobre">Sobre</a><a href="#certificados">Certificados</a><a href="#contato">Contato</a></nav>
<div className="tools"><a id="lang" href="?lang=en" lang="en" aria-label="Switch to English"><b>PT</b> / EN</a>

<button id="theme" aria-pressed="false">☾</button><button id="prompt" aria-label="Abrir terminal" aria-haspopup="dialog" title="Terminal (Ctrl + K)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l6 6-6 6m9 0h7"/></svg></button>
<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">☰</button></div>
</div></header>
<main id="principal">
<Avatar english={false}/>
<div className="wrap">
<section id="projetos">
<div className="heading"><div><div className="mono index">/ 01</div><h2>Projetos</h2></div><p>Escolha um dos seis laboratórios para testar uma técnica de defesa no navegador.</p></div>
<div className="cards"><button className="card" data-lab="log" aria-haspopup="dialog">
<span className="art"><img src="./logs.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Análise de logs<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Filtre eventos de autenticação e reconstrua a sequência de um acesso.</span></button><button className="card" data-lab="phish" aria-haspopup="dialog">
<span className="art"><img src="./phishing.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Detecção de phishing<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Examine uma mensagem e descubra quais sinais merecem atenção.</span></button><button className="card" data-lab="hash" aria-haspopup="dialog">
<span className="art"><img src="./hash.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Integridade de arquivos<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Compare duas configurações ou calcule o SHA-256 de arquivos locais.</span></button><button className="card" data-lab="ir" aria-haspopup="dialog">
<span className="art"><img src="./incident.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Resposta a incidentes<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Decida como agir diante de uma sessão que o titular não reconhece.</span></button><button className="card" data-lab="network" aria-haspopup="dialog">
<span className="art"><img src="./network.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Monitor de rede<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Isole protocolos e identifique o dispositivo com maior volume de tráfego.</span></button><button className="card" data-lab="audit" aria-haspopup="dialog">
<span className="art"><img src="./audit.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Auditoria de permissões<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Compare permissões de um perfil com a regra de acesso da equipe.</span></button></div><article className="seven"><h3>Seven Lite</h3><p>Navegador para Windows com perfis separados, bloqueio de rastreadores e controle de permissões por site.</p></article></section>
<section id="soc">
<div className="heading"><div><div className="mono index">/ 02</div><h2>Painel SOC</h2></div><p>Selecione um evento simulado para ver o que motivou a decisão de triagem.</p></div>
<div className="panel">
<div className="row strip"><span className="mono"><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg> Dados simulados</span>
<div className="switch" id="period"><button aria-pressed="true" data-hours="24">24 h</button><button aria-pressed="false" data-hours="12">12 h</button><button aria-pressed="false" data-hours="6">6 h</button></div></div>
<div id="metrics"></div>
<div id="plot"></div>
<div className="feed"><div id="events"></div><div id="evidence" aria-live="polite"></div></div></div>
</section>
<section id="relatorios"><div className="heading"><div><div className="mono index">/ 03</div><h2>Relatórios</h2></div><p>Investigações simuladas com evidências, hipóteses e critérios para encerrar cada caso.</p></div><details className="report" id="ir01"><summary><span className="mono">IR–01 / 09:42</span><b>Acesso em dispositivo novo</b></summary><div className="reportbody"><div><h3>Evidências</h3><p>Entre 09:40 e 09:42, a conta ana.s registrou cinco falhas e um login em um dispositivo novo. A sessão anterior usava outro dispositivo.</p></div><div><h3>Hipótese</h3><p>A sequência justifica prioridade alta, mas uma troca de aparelho também explicaria o evento. Só os registros de login não confirmam invasão.</p></div><div><h3>Decisão</h3><p>Na simulação, Ana não reconheceu o acesso. A sessão foi revogada e o histórico do segundo fator foi revisado. Antes de encerrar, confirmar a recuperação com Ana e revisar as ações da sessão.</p></div></div></details><details className="report" id="ir02"><summary><span className="mono">IR–02 / 09:51</span><b>Pico de tráfego no backup</b></summary><div className="reportbody"><div><h3>Evidências</h3><p>O servidor srv-02 enviou 820 MB por HTTPS entre 09:51 e 09:56. O destino interno foi 192.0.2.20. A conta servico.backup iniciou uma sessão às 09:51.</p></div><div><h3>Hipótese</h3><p>O volume chamou atenção, mas o horário coincidiu com a janela de cópia. Era preciso confirmar se o destino e o tamanho correspondiam à tarefa.</p></div><div><h3>Decisão</h3><p>O registro da tarefa confirmou o mesmo destino e os mesmos 820 MB. Caso encerrado como atividade prevista. Uma mudança de destino justificaria nova análise.</p></div></div></details></section>
<section id="sobre">
<div className="heading"><div><div className="mono index">/ 04</div><h2>Sobre mim</h2></div><p>Sou Victor Canoas. Uso a programação para entender o que acontece entre um alerta e a decisão de investigar um incidente.</p></div>
<div className="about">
<div><h3>Minha trajetória</h3><ol><li><b>Desenvolvimento</b><p>Em 2026, estudei Python, desenvolvimento web e bancos de dados na Fundação Bradesco.</p></li><li><b>Segurança defensiva</b><p>Cursos de 2026 na Cursa e no SENAI, com foco em proteção de dados e resposta a incidentes.</p></li><li><b>Laboratórios Blue Team</b><p>Simulações de triagem e resposta a incidentes com documentação das decisões.</p></li></ol></div><div id="skills"><h3>Conhecimentos</h3><div className="skills"><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><div><b>Nos projetos</b><p>JavaScript · HTML · CSS · Web Crypto</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18v14H3zM7 10l3 2-3 2m6 0h4"/></svg><div><b>Temas de estudo</b><p>Python · Bash · Linux · Windows</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3a3 3 0 1 0 .01 0M5 16a3 3 0 1 0 .01 0M19 16a3 3 0 1 0 .01 0M12 9v4H5v3m7-3h7v3"/></svg><div><b>Redes e tráfego</b><p>TCP/IP · Wireshark</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M1 12Q12-4 23 12 12 28 1 12M12 8a4 4 0 1 0 .01 0"/></svg><div><b>Monitoramento</b><p>SIEM · Wazuh · Splunk</p></div></div></div></div></div>
<figure aria-label="Escultura digital de linhas em movimento">
<canvas id="orbit" width="900" height="900" aria-hidden="true"></canvas>
<button id="motion" aria-label="Pausar animação">Ⅱ</button>
</figure></section>
<section id="certificados"><div className="sectionName"><div className="mono index">/ 05</div><h2>Certificados</h2></div>
<div className="filterbar"><div className="switch" id="schools" aria-label="Filtrar por instituição" role="group"></div><span className="mono" id="stats" aria-live="polite"></span></div>
<div id="credentials"><p>Cursos e certificados de 2026.</p></div></section>
<section id="contato"><h2>Contato</h2><div className="buttons"><a className="btn" href="https://github.com/canoasvictor">GitHub ↗</a><a className="btn" href="https://www.instagram.com/victor.canoas/">Instagram ↗</a></div></section><footer className="row"><span>© Victor Canoas</span><a href="#top">Voltar ao topo ↑</a></footer>
</div></main>
<dialog aria-labelledby="labTitle"><div className="row dialogHead"><span className="mono">Laboratório local / Blue Team</span><button id="close" aria-label="Fechar">×</button></div>
<div className="lab"><h2 id="labTitle"></h2><div id="workspace"></div></div></dialog>
<dialog id="console" aria-labelledby="termTitle">
<div className="dialogHead row"><span className="mono" id="termTitle">VC / Terminal</span><button aria-label="Fechar" id="exit">×</button></div>
<div className="terminal"><div id="response" role="status"></div>
<div id="shortcuts"></div>
<form id="shell"><label htmlFor="command">vc ~ $</label><input id="command" autoComplete="off" spellCheck="false" maxLength={32} autoCapitalize="off" placeholder="help"/><button aria-label="Executar">↵</button></form></div>
</dialog>
</>}