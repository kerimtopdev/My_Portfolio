import { profile, experience, work, skills } from './profile';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Home() {
  const contacts = [
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : '' },
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ].filter(({ href }) => href);
  return (
    <div className="min-h-screen bg-[#050510] text-cyan-50 selection:bg-fuchsia-500/30 selection:text-fuchsia-200">
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
      <header className="sticky top-0 z-50 border-b border-cyan-900/50 bg-[#050510]/95 backdrop-blur-md">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="font-mono text-lg font-bold tracking-widest text-cyan-300">KY<span className="text-fuchsia-400">.</span></a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wider text-cyan-100/80">
            <a href="#about">About</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a>{contacts.length > 0 && <a href="#contact">Contact</a>}
          </div>
        </nav>
      </header>
      <main id="top" className="relative mx-auto max-w-6xl px-6 pb-20">
        <section className="grid items-center gap-12 py-20 md:grid-cols-[1fr_220px] md:py-28">
          <div className="space-y-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Backend engineering / Cloud / Integrations</p>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">Kerim <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Yalchin</span></h1>
            <p className="text-2xl font-medium text-cyan-100">{profile.title}</p>
            <p className="max-w-2xl border-l-2 border-fuchsia-500/60 pl-5 text-lg leading-relaxed text-slate-300">Building reliable enterprise software, scalable backend services and secure cloud integrations.</p>
            <div className="flex flex-wrap gap-4 pt-3">
              <a className="border border-cyan-400/60 bg-cyan-950/40 px-5 py-3 font-mono text-sm font-bold text-cyan-200 hover:bg-cyan-900/60" href="#experience">View experience →</a>
              <a className="border border-fuchsia-400/40 px-5 py-3 font-mono text-sm font-bold text-fuchsia-200 hover:bg-fuchsia-950/40" href={`${basePath}/Kerim_Yalchin_Resume.txt`} download>Download resume ↓</a>
            </div>
          </div>
          <div aria-label="Kerim Yalchin monogram" className="mx-auto flex aspect-square w-44 items-center justify-center rounded-sm border border-cyan-400/30 bg-gradient-to-br from-cyan-950/60 to-fuchsia-950/40 font-mono text-6xl font-bold tracking-tighter text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,0.12)] md:w-full">KY<span className="text-fuchsia-400">.</span></div>
        </section>
        <section aria-label="Career highlights" className="grid gap-4 border-y border-cyan-900/40 py-6 sm:grid-cols-3">
          {[["10+ years", "Software engineering"], ["25%", "Response performance improvement"], ["20%", "Operational workflow improvement"]].map(([value,label]) => <div key={label} className="p-4"><p className="font-mono text-3xl font-bold text-cyan-300">{value}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>)}
        </section>
        <section id="about" className="scroll-mt-28 border-b border-cyan-900/40 py-16">
          <Heading>About me</Heading>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300">{profile.summary}</p>
        </section>
        <section id="work" className="scroll-mt-28 py-16">
          <Heading>Selected engineering work</Heading>
          <p className="mt-3 text-slate-400">Areas of delivery drawn from my professional experience.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {work.map((item) => <article key={item.title} className="space-y-4 border border-cyan-900/60 bg-[#0a0a1a] p-6 transition-colors hover:border-cyan-400/50">
              <h3 className="text-xl font-bold text-white">{item.title}</h3><p className="leading-relaxed text-slate-300">{item.description}</p><p className="text-sm font-semibold text-cyan-300">{item.impact}</p><Tags items={item.tags} />
            </article>)}
          </div>
        </section>
        <section id="experience" className="scroll-mt-28 border-t border-cyan-900/40 py-16">
          <Heading>Professional experience</Heading>
          <div className="mt-8 space-y-6">
            {experience.map((job) => <article key={`${job.company}-${job.role}`} className="border-l-2 border-fuchsia-500/50 bg-[#0a0a1a] p-6 md:p-8">
              <h3 className="text-xl font-bold text-white">{job.role}</h3>{job.company && <p className="mt-1 font-mono text-sm text-cyan-300">{job.company}</p>}
              <ul className="mt-5 space-y-3 text-slate-300">{job.highlights.map((highlight) => <li key={highlight} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="text-fuchsia-400">›</span><span>{highlight}</span></li>)}</ul>
            </article>)}
          </div>
        </section>
        <section id="skills" className="scroll-mt-28 border-t border-cyan-900/40 py-16">
          <Heading>Technical skills</Heading>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{skills.map((group) => <article key={group.name} className="space-y-4 border border-cyan-900/60 bg-[#0a0a1a] p-6"><h3 className="font-mono text-sm font-bold uppercase tracking-wider text-cyan-300">{group.name}</h3><Tags items={group.items} /></article>)}</div>
        </section>
        {contacts.length > 0 && <section id="contact" className="scroll-mt-28 border-t border-cyan-900/40 py-16"><Heading>Contact</Heading><div className="mt-6 flex flex-wrap gap-5">{contacts.map(({label,href}) => <a key={label} className="text-cyan-300 underline" href={href}>{label}</a>)}</div></section>}
      </main>
      <footer className="relative border-t border-cyan-900/40 px-6 py-8 text-center text-sm text-slate-400"><p>{profile.name} · {profile.title}</p><p className="mt-2 text-xs">Based on the GitFolio template by GitHub (MIT License).</p></footer>
    </div>
  );
}

function Heading({ children }: { children: string }) {
  return <h2 className="font-mono text-2xl font-bold tracking-tight text-fuchsia-300"><span aria-hidden="true" className="text-fuchsia-500">// </span>{children}</h2>;
}
function Tags({ items }: { items: string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map((item) => <span key={item} className="border border-cyan-900/70 bg-cyan-950/30 px-2.5 py-1 text-xs text-cyan-100">{item}</span>)}</div>;
}
