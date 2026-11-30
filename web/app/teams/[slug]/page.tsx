import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTeam, getTeams } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getTeams().map((team) => ({ slug: team.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const team = getTeam(slug);
  return team ? { title: team.definition.name, description: team.definition.description } : {};
}

export default async function TeamDetailPage({ params }: Props) {
  const { slug } = await params;
  const team = getTeam(slug);
  if (!team) notFound();
  const data = team.definition;

  return (
    <div className="page-shell inner-page">
      <div className="breadcrumbs"><Link href="/teams">Teams</Link><span>/</span><span>{data.department}</span></div>
      <section className="team-detail-hero">
        <div><div className="eyebrow">TEAM PACKAGE / {data.teamId}</div><h1>{data.name}</h1><p>{data.description}</p></div>
        <span className={`status-label status-${data.status}`}>{data.status}</span>
      </section>
      <div className="mission-panel"><div className="eyebrow">MISSION</div><p>{data.mission}</p></div>

      <section className="section-block">
        <div className="section-heading"><div><div className="eyebrow">TEAM COMPOSITION</div><h2>Members & ownership</h2></div><span className="muted">{data.members.length} members</span></div>
        <div className="member-list">
          {data.members.map((member: any) => (
            <article className="member-row" key={member.key}>
              <div className="member-avatar">{member.name.slice(0, 1)}</div>
              <div className="member-main"><h3>{member.name}</h3><span>{member.title}</span><code>{member.agentRef}</code></div>
              <div className="member-responsibilities"><strong>Owns</strong>{member.owns.map((item: string) => <span key={item}>{item}</span>)}</div>
              <div className="member-responsibilities exclusions"><strong>Does not do</strong>{member.doesNotDo.map((item: string) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <div className="detail-columns">
        <section className="detail-panel"><div className="eyebrow">COORDINATION</div><h2>Chief of Staff</h2><p>{data.chiefOfStaff}</p>{data.coordination.rooms.map((room: any) => <div className="room-item" key={room.key}><strong>{room.name}</strong><span>{room.purpose}</span></div>)}</section>
        <section className="detail-panel"><div className="eyebrow">GOVERNANCE</div><h2>{data.governance.autonomyLevel}</h2><p>Routine default: {data.governance.routineDefault}</p><ul>{data.governance.approvalRequiredFor.map((item: string) => <li key={item}>{item.replaceAll("_", " ")}</li>)}</ul></section>
      </div>

      <section className="section-block">
        <div className="eyebrow">ACCEPTANCE</div><h2>Completion criteria</h2>
        <ul className="criteria-list">{data.acceptance.map((item: string) => <li key={item}><span>✓</span>{item}</li>)}</ul>
      </section>

      <div className="source-note">Source of truth: <code>{team.sourcePath}</code> · This package describes a team; it does not provision agents or grant permissions.</div>
    </div>
  );
}
