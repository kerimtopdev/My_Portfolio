import { profile, experience, work, skills } from './profile';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const resume = `${basePath}/Kerim_Yalchin_Resume.txt`;
const nav = [['About','about'], ['Work','work'], ['Experience','experience'], ['Skills','skills']];
const symbols = ['code','database','cloud','network'];

function Glyph({name}: {name: string}) {
  const paths: Record<string, React.ReactNode> = {
    code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
    cloud: <path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 6 6 0 0 1 0 12H6"/>,
    network: <><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/></>,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">{paths[name] || paths.code}</svg>;
}
function Tags({items}: {items: string[]}) {return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>}
function Heading({index, title, description}: {index: string; title: string; description?: string}) {return <div className="section-heading"><div className="eyebrow"><span>{index}</span> / Portfolio</div><h2>{title}</h2>{description && <p>{description}</p>}</div>}
export default function Home() {
  const contacts = [{label:'Email',href:profile.email ? `mailto:${profile.email}` : ''},{label:'GitHub',href:profile.github},{label:'LinkedIn',href:profile.linkedin}].filter(c=>c.href);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><nav className="shell nav" aria-label="Main navigation"><a className="brand" href="#top"><span className="brand-mark">K<span>Y</span></span><span>Kerim Yalchin</span></a><div className="nav-links">{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}{contacts.length>0 && <a href="#contact">Contact</a>}</div><a className="nav-resume" href={resume} download>Resume <Glyph name="download"/></a></nav></header>
    <main id="main" className="shell">
      <section id="top" className="hero"><div className="hero-copy"><div className="eyebrow"><span className="dot"/> Backend · Cloud · Integrations</div><h1>Engineering<br/>software that<br/><em>works at scale.</em></h1><p className="intro">I'm <strong>{profile.name}</strong>, a {profile.title.toLowerCase()} building reliable enterprise systems, backend services and secure cloud integrations.</p><div className="actions"><a className="button primary" href="#work">Explore my work <Glyph name="arrow"/></a><a className="button secondary" href={resume} download><Glyph name="download"/> Download resume</a></div></div>
      <div className="hero-visual" aria-label="Illustration of backend system architecture"><div className="visual-top"><span><i/> SYSTEM ARCHITECTURE</span><span>KY / 01</span></div><div className="diagram"><svg viewBox="0 0 420 320" role="img" aria-label="API connected to services, data and cloud infrastructure"><defs><linearGradient id="line" x1="0" x2="1"><stop stopColor="#78e8c3"/><stop offset="1" stopColor="#7ca6ff"/></linearGradient><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#38505d"/></pattern></defs><rect width="420" height="320" fill="url(#dots)" opacity=".45"/><g fill="none" stroke="url(#line)" strokeWidth="1.5"><path d="M210 72V124M210 176V215H72V248M210 176V248M210 215H348V248"/><circle cx="210" cy="215" r="4" fill="#78e8c3"/></g><g fill="#15272e" stroke="#49766d"><rect x="144" y="22" width="132" height="50" rx="9"/><rect x="120" y="124" width="180" height="52" rx="9"/><rect x="12" y="248" width="120" height="48" rx="9"/><rect x="150" y="248" width="120" height="48" rx="9"/><rect x="288" y="248" width="120" height="48" rx="9"/></g><g fill="#d8e8e4" fontSize="12" fontFamily="monospace" textAnchor="middle"><text x="210" y="52">API gateway</text><text x="210" y="146" fill="#78e8c3" fontWeight="bold">SERVICE LAYER</text><text x="210" y="162" fontSize="10">Python / Node.js</text><text x="72" y="277">Data</text><text x="210" y="277">Events</text><text x="348" y="277">Cloud</text></g></svg></div><div className="visual-bottom"><span>Designed for reliability</span><span>Illustrative architecture</span></div></div></section>
      <section className="metrics" aria-label="Career highlights">{[['10+','Years of engineering experience'],['25%','Application response improvement'],['20%','Operational workflow improvement']].map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</section>
      <section id="about" className="section about"><Heading index="01" title="About me"/><div><p className="large-copy">{profile.summary}</p><div className="tags emphasis"><span>Technical leadership</span><span>Secure development</span><span>Production reliability</span></div></div></section>
      <section id="work" className="section"><Heading index="02" title="Selected engineering work" description="Four areas of delivery from my professional experience."/><div className="work-grid">{work.map((item,i)=><article className="work-card" key={item.title}><div className="card-top"><span className="glyph"><Glyph name={symbols[i]}/></span><span className="card-index">0{i+1}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="impact"><span className="dot"/>{item.impact}</div><Tags items={item.tags}/></article>)}</div></section>
      <section id="experience" className="section"><Heading index="03" title="Professional experience" description="Building, improving and supporting business-critical software."/><div className="timeline">{experience.map((job,i)=><article key={`${job.company}-${job.role}`} className="job"><div className="job-label"><span className="timeline-number">0{i+1}</span><h3>{job.role}</h3>{job.company && <p>{job.company}</p>}</div><ul>{job.highlights.map(h=><li key={h}>{h}</li>)}</ul></article>)}</div></section>
      <section id="skills" className="section"><Heading index="04" title="Technical toolkit" description="Technologies and practices across the software delivery lifecycle."/><div className="skills-grid">{skills.map((g,i)=><article key={g.name} className="skill-card"><div className="skill-heading"><span className="glyph"><Glyph name={symbols[i%4]}/></span><h3>{g.name}</h3></div><Tags items={g.items}/></article>)}</div></section>
      <section className="closing" id={contacts.length?'contact':undefined}><div><div className="eyebrow">Full career profile</div><h2>More about my experience.</h2><p>Download my resume for a detailed overview of my background.</p>{contacts.length>0 && <div className="contact-links">{contacts.map(c=><a key={c.label} href={c.href}>{c.label} ↗</a>)}</div>}</div><a className="button primary" href={resume} download>Download resume <Glyph name="download"/></a></section>
    </main><footer className="shell footer"><span>{profile.name} · {profile.title}</span><a href="#top">Back to top ↑</a><small>Based on GitFolio (MIT License).</small></footer>
  </>;
}
