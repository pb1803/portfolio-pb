import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, AudioLines, Check, ChevronRight, CircleHelp, Code2, Download, ExternalLink, Github, GraduationCap, Mail, Maximize2, Minimize2, Moon, Search, Send, Sun, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { categories, hotspots, profile, projects } from './data';
import './style.css';

const labels = { about:'About me', github:'GitHub activity', education:'Education & certifications', research:'Research papers', timeline:'Experience & architecture', social:'Find me online', terminal:'Interactive terminal' };

function useAmbientSound() {
  const contextRef = useRef(null), sourceRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const stop = () => {
    try { sourceRef.current?.stop(); } catch { /* already stopped */ }
    sourceRef.current?.disconnect(); sourceRef.current = null;
    contextRef.current?.close(); contextRef.current = null; setPlaying(false);
  };
  const toggle = async () => {
    if (playing) return stop();
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const context = new Ctx();
      await context.resume();
      const seconds = 4, buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
      const samples = buffer.getChannelData(0);
      let filtered = 0;
      for (let i=0; i<samples.length; i++) { filtered = (filtered + 0.018 * (Math.random()*2-1)) / 1.018; samples[i] = filtered * 3.2; }
      const source = context.createBufferSource(); source.buffer = buffer; source.loop = true;
      const lowpass = context.createBiquadFilter(); lowpass.type='lowpass'; lowpass.frequency.value=1250;
      const gain = context.createGain(); gain.gain.value = .15;
      source.connect(lowpass); lowpass.connect(gain); gain.connect(context.destination); source.start();
      sourceRef.current = source; contextRef.current = context; setPlaying(true);
    } catch (error) { console.error('Audio unavailable:', error); stop(); }
  };
  useEffect(() => () => { try { sourceRef.current?.stop(); contextRef.current?.close(); } catch {} }, []);
  return { playing, toggle };
}

function SocialLinks({ vertical=false }) {
  const socials = [
    { title:'GitHub', url:`https://github.com/${profile.github}`, icon:<Github size={19}/> },
    { title:'LinkedIn', url:profile.linkedIn, icon:<span className="text-icon">in</span> },
    { title:'X / Twitter', url:profile.twitter, icon:<span className="text-icon">𝕏</span> },
    { title:'Email', url:profile.email && `mailto:${profile.email}`, icon:<Mail size={19}/> },
  ];
  return <div className={vertical?'social-links vertical':'social-links'}>{socials.map(s => s.url ? <a className="social-link" key={s.title} href={s.url} target={s.title==='Email'?undefined:'_blank'} rel="noopener noreferrer" title={s.title} aria-label={s.title}>{s.icon}<span>{s.title}</span><ExternalLink size={13}/></a> : <div className="social-link unavailable" key={s.title} title={`Add your ${s.title} URL in src/data.js`}>{s.icon}<span>{s.title}</span><small>Coming soon</small></div>)}</div>;
}

function ProjectListing({ category }) {
  const group = categories.find(c => c.id === category);
  const filtered = projects.filter(p => p.categories.includes(category));
  return <><div className="panel-kicker">{group?.icon} PROJECT SHOWCASE</div><h2>{group?.title}</h2><p className="lead">{group?.description}</p><div className="project-list">{filtered.map((p, i) => <article className="project-card" key={p.title}><div className="project-top"><span className="project-num">0{i+1}</span><h3>{p.title}</h3></div><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a href={p.repo} target="_blank" rel="noopener noreferrer" className="project-link">Explore source <ArrowRight size={16}/></a></article>)}</div></>;
}

function GithubPanel() {
  const [data, setData] = useState(null), [error, setError] = useState('');
  useEffect(() => { let active = true; const controller = new AbortController();
    Promise.all([fetch(`https://api.github.com/users/${profile.github}`,{signal:controller.signal}),fetch(`https://api.github.com/users/${profile.github}/repos?sort=updated&per_page=5`,{signal:controller.signal})]).then(async ([a,b]) => {
      if (!a.ok || !b.ok) throw new Error('GitHub API is temporarily unavailable.');
      const [user,repos] = await Promise.all([a.json(),b.json()]); if (active) setData({user,repos});
    }).catch(e => { if (active && e.name!=='AbortError') setError(e.message); });
    return ()=>{active=false; controller.abort()};
  },[]);
  return <><div className="panel-kicker">LIVE / PUBLIC GITHUB API</div><h2>Built in public.</h2>{data ? <><div className="stats"><div><strong>{data.user.public_repos}</strong><span>Public repositories</span></div><div><strong>{data.user.followers}</strong><span>Followers</span></div><div><strong>{data.user.following}</strong><span>Following</span></div></div><h3>Recently updated repos</h3><div className="repo-list">{data.repos.map(repo=><a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><Code2 size={17}/><span>{repo.name}<small>{repo.language || 'Repository'}</small></span><ExternalLink size={15}/></a>)}</div></> : <p className="lead">{error || 'Loading public repository data…'}</p>}<a className="action-link" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">View GitHub profile <ExternalLink size={16}/></a><p className="fineprint">GitHub's public REST API does not provide the contribution calendar here; the illustration's heatmap is decorative.</p></>;
}

function PanelContent({ panel, category, open }) {
  if (category) return <ProjectListing category={category}/>;
  switch(panel) {
    case 'about': return <><div className="panel-kicker">THE PERSON BEHIND THE CODE</div><h2>Hi, I'm Prajwal.</h2><p className="lead">{profile.summary}</p><div className="info-block"><h3>What I care about</h3><p>Reliable backends, thoughtful user experiences, explainable tooling, and learning the fundamentals behind the abstractions.</p></div><div className="tags"><span>Software engineering</span><span>Systems</span><span>Applied AI</span><span>Creative interfaces</span></div><button className="inline-action" onClick={()=>open('category','web')}>Explore my work <ArrowRight size={17}/></button></>;
    case 'github': return <GithubPanel/>;
    case 'education': return <><div className="panel-kicker">STUDY / LEARN / BUILD</div><h2>Education & learning</h2><div className="timeline-item"><span>01</span><div><h3>{profile.institution}</h3><p>{profile.degree} · Undergraduate studies</p><small>Relevant interests: data structures, networks, operating systems, databases, software engineering.</small></div></div><div className="empty-state"><GraduationCap size={22}/><p>Certificates can be added here once you provide their titles, dates, and verification URLs.</p></div></>;
    case 'research': return <><div className="panel-kicker">READ / EXPLORE</div><h2>Research & publications</h2><p className="lead">A reading corner for project reports, technical write-ups, papers and publications.</p><div className="empty-state"><Code2/><p>No verified papers or PDFs have been added yet.</p><small>To embed a PDF, add it under <code>public/papers/</code> and register it in the content data.</small></div></>;
    case 'timeline': return <><div className="panel-kicker">SYSTEMS / JOURNEY</div><h2>Build timeline</h2><p className="lead">A look at the kind of engineering I explore through hands-on projects.</p>{[{title:'Live collaboration',text:'Draft Arena explores synchronized bidding, event-driven room updates and resilient backend state.'},{title:'Code intelligence',text:'Patch Docket analyzes changes across files and dependencies to explain potential impact.'},{title:'Systems exploration',text:'Layer One turns browser internals and network activity into learning tools.'},{title:'Spatial computing',text:'Space Sync explores multi-view room capture and editable 3D environments.'}].map((x,i)=><div className="timeline-item" key={x.title}><span>0{i+1}</span><div><h3>{x.title}</h3><p>{x.text}</p></div></div>)}<p className="fineprint">Formal employment dates and hackathon awards can be included once verified.</p></>;
    case 'social': return <><div className="panel-kicker">SAY HELLO</div><h2>Let's connect.</h2><p className="lead">Find my work, collaborations, and ways to get in touch.</p><SocialLinks vertical/></>;
    case 'terminal': return <><div className="panel-kicker">CONSOLE / AVAILABLE COMMANDS</div><h2>The workspace terminal</h2><p className="lead">Use the command bar at the bottom of the page. Try <code>help</code>, <code>projects</code>, <code>about</code>, <code>github</code>, <code>theme</code> or <code>clear</code>.</p></>;
    default: return null;
  }
}

function App() {
  const [night,setNight] = useState(false);
  const [opened,setOpened] = useState(null);
  const [tooltip,setTooltip] = useState(null);
  const [query,setQuery] = useState('');
  const [searchOpen,setSearchOpen] = useState(false);
  const [showHotspots,setShowHotspots] = useState(false);
  const [toast,setToast] = useState('');
  const [terminalInput,setTerminalInput] = useState('');
  const [terminalHistory,setTerminalHistory] = useState(['Welcome to Prajwal OS. Type help for commands.']);
  const [terminalExpanded,setTerminalExpanded] = useState(false);
  const [fullScreen,setFullScreen] = useState(false);
  const {playing,toggle:toggleAudio} = useAmbientSound();
  const scrollRef = useRef(null), searchRef=useRef(null);
  const open = (kind, value) => { setOpened({kind,value}); setSearchOpen(false); setTooltip(null); };
  const notify = text => { setToast(text); window.setTimeout(()=>setToast(''),2800); };
  const onHotspot = spot => {
    if (spot.kind==='easter') return notify('Refueling code with tea... ☕');
    if (spot.kind==='outbound') {
      const url = spot.value==='github' ? `https://github.com/${profile.github}` : spot.value==='email' ? (profile.email && `mailto:${profile.email}`) : profile[spot.value];
      if (!url) return open('panel','social');
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    open(spot.kind, spot.value);
  };
  const searchItems = useMemo(()=>[...categories.map(c=>({label:c.title,detail:'Project category',kind:'category',value:c.id})),...Object.keys(labels).map(k=>({label:labels[k],detail:'Workspace section',kind:'panel',value:k}))],[]);
  const matches = searchItems.filter(x=>`${x.label} ${x.detail}`.toLowerCase().includes(query.toLowerCase())).slice(0,8);
  useEffect(()=>{const onKey = e => {if (e.key==='Escape'){setOpened(null);setSearchOpen(false);setTerminalExpanded(false)} if(e.key.toLowerCase()==='h' && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)){setShowHotspots(v=>!v)} if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();setSearchOpen(true);searchRef.current?.focus();}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
  useEffect(()=>{document.body.style.overflow=opened?'hidden':'';return()=>document.body.style.overflow=''},[opened]);
  useEffect(()=>{if(searchOpen) searchRef.current?.focus();},[searchOpen]);
  const executeCommand = e => {e.preventDefault();let cmd=terminalInput.trim().toLowerCase();if(!cmd)return;setTerminalInput('');if(cmd==='clear'){setTerminalHistory([]);return;}const messages={help:'Commands: help, about, projects, github, education, research, timeline, theme, clear',whoami:'Prajwal — Software Engineer',ls:'about/  projects/  github/  education/  research/  timeline/'};let result=messages[cmd] || `Command not found: ${cmd}. Try help.`;
    if(cmd==='theme'){setNight(n=>!n);result='Theme switched.'}
    if(cmd==='projects') {open('category','web');result='Opening projects…'}
    if(['about','github','education','research','timeline'].includes(cmd)){open('panel',cmd);result=`Opening ${cmd}…`}
    setTerminalHistory(h=>[...h,`$ ${cmd}`,result].slice(-14));setTerminalExpanded(true);
  };
  const doFullscreen=()=>{if(!document.fullscreenElement){document.documentElement.requestFullscreen?.().then(()=>setFullScreen(true)).catch(()=>notify('Fullscreen not available'));}else{document.exitFullscreen?.().then(()=>setFullScreen(false))}};
  return <main className={night?'app night':'app day'}>
    <div className="landscape-band" aria-hidden="true"/>
    <div className="scene-scroll" ref={scrollRef}>
      <section className="scene" aria-label="Interactive illustrated portfolio room">
        <img className="scene-image" src="/assets/room-day.webp" alt="An illustrated software engineer's room with a desk, portfolio projects, sofa, window, and whiteboard" />
        <img className="scene-image night-image" src="/assets/room-night.webp" alt="" aria-hidden="true" style={{opacity:night?1:0}}/>
        <div className="image-vignette"/>
        {hotspots.map(spot=><button key={spot.id} type="button" className={'hotspot '+(showHotspots?'debug':'')} style={{left:`${spot.x}%`,top:`${spot.y}%`,width:`${spot.w}%`,height:`${spot.h}%`}} aria-label={spot.label} onClick={()=>onHotspot(spot)} onMouseEnter={()=>setTooltip(spot.id)} onMouseLeave={()=>setTooltip(null)} onFocus={()=>setTooltip(spot.id)} onBlur={()=>setTooltip(null)}><span className="hotspot-shimmer"/><span className={'hotspot-tip '+(tooltip===spot.id?'visible':'')}>{spot.label}</span>{spot.id==='tea'&&<span className="steam">♨</span>}</button>)}
        {/* The original illustrated objects *are* the visible interface. These are invisible, accessible click areas registered directly on each object. */}
        <button className="scene-control audio-zone" aria-label={playing?'Turn ambient rain off':'Turn ambient rain on'} title={playing?'Stop ambient rain':'Play ambient rain'} onClick={toggleAudio}><span className="sr-only">Audio</span></button>
        <button className="scene-control theme-zone" aria-label={night?'Switch to morning':'Switch to evening'} title={night?'Switch to morning':'Switch to evening'} onClick={()=>setNight(n=>!n)}><span className="sr-only">Day / night</span></button>
        <button className="scene-control search-zone" aria-label="Search portfolio" title="Search portfolio (Ctrl+K)" onClick={()=>setSearchOpen(v=>!v)}><span className="sr-only">Search</span></button>
        <button className="scene-control fullscreen-zone" aria-label="Toggle full screen" title="Full screen" onClick={doFullscreen}><span className="sr-only">Full screen</span></button>
        <button className="scene-control terminal-zone" aria-label="Open terminal" title="Open interactive terminal" onClick={()=>setTerminalExpanded(v=>!v)}><span className="sr-only">Terminal</span></button>
        <button className="scene-control resume-zone" aria-label="Download resume" title="Download resume" onClick={()=>profile.resume?window.open(profile.resume,'_blank'):notify('Resume PDF will be available here soon.') }><span className="sr-only">Download resume</span></button>
        {searchOpen&&<div className="art-search-popover"><div className="art-search-input"><Search size={18}/><input ref={searchRef} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects, skills, education…" aria-label="Search sections"/><button aria-label="Close search" onClick={()=>setSearchOpen(false)}><X size={17}/></button></div><div className="art-search-results">{matches.length?matches.map(x=><button key={`${x.kind}-${x.value}`} onClick={()=>{open(x.kind,x.value);setQuery('')}}><span>{x.label}</span><small>{x.detail}</small><ChevronRight size={16}/></button>):<p>No matches found</p>}</div></div>}
        {playing&&<div className="audio-pulse" aria-hidden="true">♫</div>}
      </section>
    </div>
    <nav className="mobile-nav" aria-label="Mobile quick navigation"><button onClick={()=>open('panel','about')}>About</button><button onClick={()=>open('category','web')}>Projects</button><button onClick={()=>open('panel','github')}>GitHub</button><button onClick={()=>open('panel','social')}>Contact</button></nav>
    <div className="mobile-bottom-bar"><button onClick={()=>setTerminalExpanded(v=>!v)}><Terminal size={16}/> Terminal</button><button onClick={()=>profile.resume?window.open(profile.resume,'_blank'):notify('Resume PDF will be available here soon.')}><Download size={16}/> Resume</button></div>
    {terminalExpanded&&<div className="terminal-console"><div className="terminal-console-head"><span>prajwal@portfolio:~</span><button onClick={()=>setTerminalExpanded(false)} aria-label="Close terminal"><X size={17}/></button></div><div className="terminal-history">{terminalHistory.map((line,i)=><p key={i}>{line}</p>)}</div><form className="terminal-form" onSubmit={executeCommand}><span>$</span><input autoFocus value={terminalInput} onChange={e=>setTerminalInput(e.target.value)} placeholder="Type help and press Enter" aria-label="Terminal command"/><button type="submit" aria-label="Run command"><Send size={16}/></button></form></div>}
    <section className="mobile-content"><h2>Explore my workspace</h2><p>The illustrated desktop is interactive. On smaller screens, use the cards below for easier navigation.</p><div className="mobile-grid">{categories.map(c=><button key={c.id} onClick={()=>open('category',c.id)}><span>{c.icon}</span><strong>{c.title}</strong><ArrowRight size={16}/></button>)}</div><div className="mobile-secondary"><button onClick={()=>open('panel','education')}>Education</button><button onClick={()=>open('panel','research')}>Research</button><button onClick={()=>open('panel','timeline')}>Timeline</button></div></section>
    {toast&&<div className="toast" role="status">{toast}</div>}
    {opened&&<div className="modal-layer" onMouseDown={e=>{if(e.target===e.currentTarget)setOpened(null)}}><div className="modal-dialog" role="dialog" aria-modal="true" aria-label={opened.kind==='category'?'Projects':labels[opened.value]}><div className="modal-top"><span className="window-dots"><i/><i/><i/></span><span>prajwal.dev / {opened.value}</span><button onClick={()=>setOpened(null)} title="Close panel" aria-label="Close panel"><X size={21}/></button></div><div className="modal-body"><PanelContent panel={opened.kind==='panel'?opened.value:null} category={opened.kind==='category'?opened.value:null} open={open}/></div></div></div>}
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
