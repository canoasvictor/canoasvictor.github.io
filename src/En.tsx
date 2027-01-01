import { Avatar } from './Avatar'
export default function En(){return <>
<a className="skip" href="#principal">Skip to content</a>
<header><div className="wrap bar">
<a className="logo" href="#top" aria-label="Victor Canoas"><svg viewBox="0 0 60 34" aria-hidden="true"><path fill="currentColor" d="M0 1h10l9 20L29 1h10L23 33h-8zM60 1l-4 9h-7a7 7 0 0 0 0 14h11l-4 9h-7a16 16 0 0 1 0-32z"/></svg></a>
<nav id="nav"><a href="#projetos">Projects</a><a href="#soc">SOC</a><a href="#relatorios">Reports</a><a href="#sobre">About</a><a href="#certificados">Certificates</a><a href="#contato">Contact</a></nav>
<div className="tools"><a id="lang" href="?lang=pt" lang="pt-BR" aria-label="Mudar para português">PT / <b>EN</b></a>

<button id="theme" aria-pressed="false">☾</button><button id="prompt" aria-label="Open terminal" aria-haspopup="dialog" title="Terminal (Ctrl + K)"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l6 6-6 6m9 0h7"/></svg></button>
<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">☰</button></div>
</div></header>
<main id="principal">
<Avatar english={true}/>
<div className="wrap">
<section id="projetos">
<div className="heading"><div><div className="mono index">/ 01</div><h2>Projects</h2></div><p>Choose one of six labs to try a defensive technique in your browser.</p></div>
<div className="cards"><button className="card" data-lab="log" aria-haspopup="dialog">
<span className="art"><img src="./logs.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Log analyzer<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Filter authentication events and reconstruct a sign-in sequence.</span></button><button className="card" data-lab="phish" aria-haspopup="dialog">
<span className="art"><img src="./phishing.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Phishing detection<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Examine a message and identify warning signs.</span></button><button className="card" data-lab="hash" aria-haspopup="dialog">
<span className="art"><img src="./hash.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">File integrity<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Compare two configurations or calculate SHA-256 for local files.</span></button><button className="card" data-lab="ir" aria-haspopup="dialog">
<span className="art"><img src="./incident.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Incident response<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Decide how to handle a session the account owner does not recognize.</span></button><button className="card" data-lab="network" aria-haspopup="dialog">
<span className="art"><img src="./network.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Network monitor<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Filter by protocol and identify the device with the most traffic.</span></button><button className="card" data-lab="audit" aria-haspopup="dialog">
<span className="art"><img src="./audit.svg" width="480" height="224" alt=""/></span>
<span className="cardTitle">Access review<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
<span className="desc">Compare a user’s permissions with the team’s access policy.</span></button></div><article className="seven"><h3>Seven Lite</h3><p>Windows browser with separate profiles, tracker blocking and per-site permissions.</p></article></section>
<section id="soc">
<div className="heading"><div><div className="mono index">/ 02</div><h2>SOC dashboard</h2></div><p>Select a simulated event to see the evidence behind the triage decision.</p></div>
<div className="panel">
<div className="row strip"><span className="mono"><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg> Simulated data</span>
<div className="switch" id="period"><button aria-pressed="true" data-hours="24">24 h</button><button aria-pressed="false" data-hours="12">12 h</button><button aria-pressed="false" data-hours="6">6 h</button></div></div>
<div id="metrics"></div>
<div id="plot"></div>
<div className="feed"><div id="events"></div><div id="evidence" aria-live="polite"></div></div></div>
</section>
<section id="relatorios"><div className="heading"><div><div className="mono index">/ 03</div><h2>Reports</h2></div><p>Simulated investigations with evidence, hypotheses and criteria for closing each case.</p></div><details className="report" id="ir01"><summary><span className="mono">IR–01 / 09:42</span><b>Sign-in from a new device</b></summary><div className="reportbody"><div><h3>Evidence</h3><p>Between 09:40 and 09:42, ana.s recorded five failures and a successful sign-in on a new device. The prior session used a different device.</p></div><div><h3>Hypothesis</h3><p>The sequence warrants high priority, although a device change could also explain it. The login records alone do not establish a compromise.</p></div><div><h3>Decision</h3><p>In the simulation, Ana denied the sign-in. The session was revoked and second-factor history reviewed. Before closure, confirm recovery with Ana and review actions taken during the session.</p></div></div></details><details className="report" id="ir02"><summary><span className="mono">IR–02 / 09:51</span><b>Backup traffic spike</b></summary><div className="reportbody"><div><h3>Evidence</h3><p>Server srv-02 sent 820 MB over HTTPS from 09:51 to 09:56. The internal destination was 192.0.2.20. The servico.backup account signed in at 09:51.</p></div><div><h3>Hypothesis</h3><p>The volume stood out, but timing matched the backup window. Both destination and size needed to match the job record.</p></div><div><h3>Decision</h3><p>The job record confirmed the same destination and 820 MB. Closed as expected activity. A different destination would warrant a new review.</p></div></div></details></section>
<section id="sobre">
<div className="heading"><div><div className="mono index">/ 04</div><h2>About me</h2></div><p>I’m Victor Canoas. I use programming to explore what happens between an alert and the decision to investigate an incident.</p></div>
<div className="about">
<div><h3>My learning path</h3><ol><li><b>Development</b><p>In 2026, I studied Python, web development and databases at Fundação Bradesco.</p></li><li><b>Defensive security</b><p>Courses at Cursa and SENAI in 2026 covering data protection and incident response.</p></li><li><b>Blue Team labs</b><p>Simulating triage and incident response and documenting decisions.</p></li></ol></div><div id="skills"><h3>Skills</h3><div className="skills"><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><div><b>Used in these projects</b><p>JavaScript · HTML · CSS · Web Crypto</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18v14H3zM7 10l3 2-3 2m6 0h4"/></svg><div><b>Study topics</b><p>Python · Bash · Linux · Windows</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3a3 3 0 1 0 .01 0M5 16a3 3 0 1 0 .01 0M19 16a3 3 0 1 0 .01 0M12 9v4H5v3m7-3h7v3"/></svg><div><b>Networks and traffic</b><p>TCP/IP · Wireshark</p></div></div><div><svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M1 12Q12-4 23 12 12 28 1 12M12 8a4 4 0 1 0 .01 0"/></svg><div><b>Monitoring</b><p>SIEM · Wazuh · Splunk</p></div></div></div></div></div>
<figure aria-label="Digital sculpture made of moving lines">
<canvas id="orbit" width="900" height="900" aria-hidden="true"></canvas>
<button id="motion" aria-label="Pause motion">Ⅱ</button>
</figure></section>
<section id="certificados"><div className="sectionName"><div className="mono index">/ 05</div><h2>Certificates</h2></div>
<div className="filterbar"><div className="switch" id="schools" aria-label="Filter by institution" role="group"></div><span className="mono" id="stats" aria-live="polite"></span></div>
<div id="credentials"><p>Courses and certificates from 2026.</p></div></section>
<section id="contato"><h2>Contact</h2><div className="buttons"><a className="btn" href="https://github.com/canoasvictor">GitHub ↗</a><a className="btn" href="https://www.instagram.com/victor.canoas/">Instagram ↗</a></div></section><footer className="row"><span>© Victor Canoas</span><a href="#top">Back to top ↑</a></footer>
</div></main>
<dialog aria-labelledby="labTitle"><div className="row dialogHead"><span className="mono">Local lab / Blue Team</span><button id="close" aria-label="Close">×</button></div>
<div className="lab"><h2 id="labTitle"></h2><div id="workspace"></div></div></dialog>
<dialog id="console" aria-labelledby="termTitle">
<div className="dialogHead row"><span className="mono" id="termTitle">VC / Terminal</span><button aria-label="Close" id="exit">×</button></div>
<div className="terminal"><div id="response" role="status"></div>
<div id="shortcuts"></div>
<form id="shell"><label htmlFor="command">vc ~ $</label><input id="command" autoComplete="off" spellCheck="false" maxLength={32} autoCapitalize="off" placeholder="help"/><button aria-label="Run">↵</button></form></div>
</dialog></>}