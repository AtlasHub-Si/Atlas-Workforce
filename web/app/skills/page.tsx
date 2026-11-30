import { getSkills } from "@/lib/catalog";

export const metadata = { title: "Skills Library" };

export default function SkillsPage() {
  const skills = getSkills();
  const grouped = new Map<string, typeof skills>();
  for (const skill of skills) grouped.set(skill.packageName, [...(grouped.get(skill.packageName) ?? []), skill]);

  return (
    <div className="page-shell inner-page">
      <div className="page-intro">
        <div className="eyebrow">ATLAS WORKFORCE / 03</div>
        <h1>Skills <span>Library</span></h1>
        <p>Reusable capabilities described in reviewed Skill files. Skills are discovered from package folders; no skill is copied into the website database.</p>
        <div className="page-count"><strong>{skills.length}</strong> skill files</div>
      </div>
      {skills.length === 0 ? <div className="empty-state">No <code>SKILL.md</code> files found in approved packages.</div> : (
        [...grouped.entries()].map(([group, entries]) => (
          <section className="directory-section" key={group}>
            <div className="directory-section-heading"><div><span className="division-mark" /><h2>{group}</h2></div><span>{entries.length} skills</span></div>
            <div className="skill-grid">
              {entries.map((skill) => <article className="skill-card" key={skill.id}><span className="skill-symbol">◇</span><h3>{skill.name}</h3><p>{skill.description}</p><code>{skill.sourcePath}</code></article>)}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
