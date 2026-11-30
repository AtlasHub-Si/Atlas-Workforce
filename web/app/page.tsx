import Link from "next/link";
import { getAgents, getDirectoryStats, getSkills, getTeams } from "@/lib/catalog";

export default function HomePage() {
  const stats = getDirectoryStats();
  const featuredAgents = getAgents().slice(0, 8);
  const teams = getTeams();
  const skills = getSkills().slice(0, 4);

  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> AT L A S  /  WORKFORCE</div>
          <h1>Intelligence, <span>organized to work.</span></h1>
          <p className="hero-lede">
            A governed library of specialist agents, reusable skills and coordinated AI teams —
            designed to travel across runtimes without losing their identity or boundaries.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/teams">Explore teams <span>↗</span></Link>
            <Link className="button button-secondary" href="/agents">Browse agents</Link>
          </div>
          <div className="hero-note"><span className="pulse-dot" /> Canonical definitions · Runtime-independent · Human-governed</div>
        </div>

        <div className="network-panel" aria-label="Illustrative workforce network">
          <div className="network-grid" />
          <div className="network-orbit orbit-one" />
          <div className="network-orbit orbit-two" />
          <div className="network-line line-one" />
          <div className="network-line line-two" />
          <div className="network-core">
            <span className="core-symbol">A</span>
            <strong>ATLAS</strong>
            <small>WORKFORCE</small>
          </div>
          <div className="network-node node-top"><i /> Governance</div>
          <div className="network-node node-left"><i /> Agent library</div>
          <div className="network-node node-right"><i /> Team systems</div>
          <div className="network-node node-bottom"><i /> Skills & playbooks</div>
          <div className="network-caption">One intelligence · Multiple runtimes</div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Workforce catalogue statistics">
        <Stat value={stats.agents} label="Agent profiles" detail="Existing specialist library" />
        <Stat value={stats.divisions} label="Divisions" detail="Canonical categories" />
        <Stat value={stats.teams} label="Team packages" detail={stats.approvedTeams + " approved · " + (stats.teams - stats.approvedTeams) + " in draft"} />
        <Stat value={stats.skills} label="Skills" detail="Reviewed SKILL.md files" />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><div className="eyebrow">01 / ORGANIZATIONAL CAPABILITIES</div><h2>Explore the workforce</h2></div>
          <p>Discover the building blocks behind an AI-native organization.</p>
        </div>
        <div className="feature-grid">
          <FeatureCard number="01" title="Agent Directory" description="Browse specialist identities, responsibilities and operating instructions from the existing library." href="/agents" icon="✧" />
          <FeatureCard number="02" title="Team Library" description="See how existing agents are composed into accountable, governed teams." href="/teams" icon="⌘" />
          <FeatureCard number="03" title="Skills Library" description="Find reusable procedures and focused capabilities contributed by reviewed packages." href="/skills" icon="◇" />
          <FeatureCard number="04" title="Atlas Frameworks" description="A separate domain for operating frameworks. Its concepts and rules will be specified with AtlasHub." href="/frameworks" icon="◎" />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><div className="eyebrow">02 / SPECIALIST NETWORK</div><h2>Meet the specialists</h2></div>
          <Link className="text-link" href="/agents">View all agents <span>↗</span></Link>
        </div>
        <div className="agent-grid">
          {featuredAgents.map((agent) => (
            <Link className="agent-card" href={`/agents/${agent.division.id}/${agent.slug}`} key={agent.id}>
              <div className="agent-card-top">
                <span className="agent-icon" style={{ borderColor: agent.division.color }}>{agent.emoji}</span>
                <span className="agent-category">{agent.division.label}</span>
              </div>
              <h3>{agent.name}</h3>
              <p>{agent.description}</p>
              <span className="card-arrow">Open profile ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block split-section">
        <div>
          <div className="eyebrow">03 / TEAM COMPOSITION</div>
          <h2>From individual expertise to coordinated delivery.</h2>
          <p className="section-copy">Teams reference canonical agent profiles instead of copying their Souls. Each package defines ownership, coordination, approval boundaries and evidence required for completion.</p>
          <Link className="button button-secondary" href="/teams">Explore team packages <span>↗</span></Link>
        </div>
        <div className="team-preview">
          {teams.length === 0 ? (
            <div className="empty-state">No team packages have been published yet.</div>
          ) : teams.slice(0, 3).map((team) => (
            <Link className="team-row" href={`/teams/${team.id}`} key={team.id}>
              <span className="team-row-symbol">⌘</span>
              <span className="team-row-copy"><strong>{team.definition.name}</strong><small>{team.definition.department} · {team.definition.members?.length ?? 0} members</small></span>
              <span className="status-label">{team.definition.status}</span>
              <span className="row-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      {skills.length > 0 && (
        <section className="section-block">
          <div className="section-heading">
            <div><div className="eyebrow">04 / REUSABLE CAPABILITIES</div><h2>Skills in the library</h2></div>
            <Link className="text-link" href="/skills">Explore skills <span>↗</span></Link>
          </div>
          <div className="skill-strip">
            {skills.map((skill) => <div className="skill-pill" key={skill.id}><span>◇</span><div><strong>{skill.name}</strong><small>{skill.packageName}</small></div></div>)}
          </div>
        </section>
      )}

      <section className="closing-band">
        <div><div className="eyebrow">ATLASHUB.SI / WORKFORCE SYSTEM</div><h2>Designed for autonomy.<br /><span>Built around accountability.</span></h2></div>
        <p>Definitions describe capability. Runtime adapters connect capability to execution. Governance controls what execution may do.</p>
      </section>
    </div>
  );
}

function Stat({ value, label, detail }: { value: number; label: string; detail: string }) {
  return <div className="stat-card"><strong>{value.toLocaleString("en-US")}</strong><span>{label}</span><small>{detail}</small></div>;
}

function FeatureCard({ number, title, description, href, icon }: { number: string; title: string; description: string; href: string; icon: string }) {
  return <Link className="feature-card" href={href}><div className="feature-card-top"><span>{number}</span><b>{icon}</b></div><h3>{title}</h3><p>{description}</p><span className="card-arrow">Explore <span>↗</span></span></Link>;
}
