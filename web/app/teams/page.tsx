import Link from "next/link";
import { getTeams } from "@/lib/catalog";

export const metadata = { title: "Team Library" };

export default function TeamsPage() {
  const teams = getTeams();

  return (
    <div className="page-shell inner-page">
      <div className="page-intro">
        <div className="eyebrow">ATLAS WORKFORCE / 02</div>
        <h1>Team <span>Library</span></h1>
        <p>Portable organizational units composed from canonical agents and reviewed skills, with explicit ownership and operating boundaries.</p>
        <div className="page-count"><strong>{teams.length}</strong> packages <span>·</span> Draft packages are not deployed</div>
      </div>

      {teams.length === 0 ? (
        <div className="empty-state">No team packages found. Add a validated <code>team.yaml</code> under <code>teams/&lt;team-id&gt;/</code>.</div>
      ) : (
        <div className="team-grid">
          {teams.map((team) => (
            <Link className="team-card" href={`/teams/${team.id}`} key={team.id}>
              <div className="team-card-top"><span className="team-card-symbol">⌘</span><span className={`status-label status-${team.definition.status}`}>{team.definition.status}</span></div>
              <div className="eyebrow">{team.definition.department}</div>
              <h2>{team.definition.name}</h2>
              <p>{team.definition.description}</p>
              <div className="team-card-meta"><span>{team.definition.members?.length ?? 0} members</span><span>Chief of Staff: {team.definition.chiefOfStaff}</span></div>
              <span className="card-arrow">Open team package ↗</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
