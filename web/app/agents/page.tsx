import Link from "next/link";
import { getAgents, getDivisions } from "@/lib/catalog";

export const metadata = { title: "Agent Directory" };

export default function AgentsPage() {
  const agents = getAgents();
  const divisions = getDivisions();

  return (
    <div className="page-shell inner-page">
      <div className="page-intro">
        <div className="eyebrow">ATLAS WORKFORCE / 01</div>
        <h1>Agent <span>Directory</span></h1>
        <p>Specialist profiles from the existing Atlas Workforce library. Each profile remains in its canonical division file.</p>
        <div className="page-count"><strong>{agents.length}</strong> profiles <span>·</span> <strong>{divisions.length}</strong> divisions</div>
      </div>

      <div className="division-nav">
        {divisions.map((division) => {
          const count = agents.filter((agent) => agent.division.id === division.id).length;
          return <a href={`#${division.id}`} key={division.id}><span style={{ background: division.color }} />{division.label}<small>{count}</small></a>;
        })}
      </div>

      {divisions.map((division) => {
        const group = agents.filter((agent) => agent.division.id === division.id);
        if (!group.length) return null;
        return (
          <section className="directory-section" id={division.id} key={division.id}>
            <div className="directory-section-heading"><div><span className="division-mark" style={{ background: division.color }} /><h2>{division.label}</h2></div><span>{group.length} profiles</span></div>
            <div className="agent-grid">
              {group.map((agent) => (
                <Link className="agent-card" href={`/agents/${agent.division.id}/${agent.slug}`} key={agent.id}>
                  <div className="agent-card-top"><span className="agent-icon" style={{ borderColor: division.color }}>{agent.emoji}</span><span className="agent-category">{division.label}</span></div>
                  <h3>{agent.name}</h3><p>{agent.description}</p><span className="card-arrow">Open profile ↗</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
