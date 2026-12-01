import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAgent, getAgents } from "@/lib/catalog";

type Props = { params: Promise<{ division: string; slug: string }> };

export function generateStaticParams() {
  return getAgents().map((agent) => ({ division: agent.division.id, slug: agent.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division, slug } = await params;
  const agent = getAgent(division, slug);
  return agent ? { title: agent.name, description: agent.description } : {};
}

export default async function AgentDetailPage({ params }: Props) {
  const { division, slug } = await params;
  const agent = getAgent(division, slug);
  if (!agent) notFound();

  return (
    <div className="page-shell inner-page">
      <div className="breadcrumbs"><Link href="/agents">Agents</Link><span>/</span><span>{agent.division.label}</span></div>
      <section className="profile-hero">
        <span className="agent-icon large" style={{ borderColor: agent.division.color }}>{agent.emoji}</span>
        <div><div className="eyebrow">{agent.division.label.toUpperCase()} / SPECIALIST PROFILE</div><h1>{agent.name}</h1><p>{agent.description}</p></div>
      </section>
      {agent.vibe && <blockquote className="vibe-quote">{agent.vibe}</blockquote>}
      <div className="profile-meta"><span>Canonical source</span><code>{agent.sourcePath}</code><a href={`https://github.com/AtlasHub-Si/Atlas-Workforce/blob/main/${agent.sourcePath}`} target="_blank" rel="noreferrer">Open on GitHub ↗</a></div>
      <section className="profile-body-wrap">
        <div className="section-heading"><div><div className="eyebrow">SOURCE PROFILE</div><h2>Mission & operating instructions</h2></div></div>
        <pre className="profile-body">{agent.body || "No profile body found."}</pre>
      </section>
    </div>
  );
}
