import Link from "next/link";

export const metadata = { title: "Atlas Frameworks" };

export default function FrameworksPage() {
  return (
    <div className="page-shell inner-page">
      <div className="page-intro">
        <div className="eyebrow">ATLASHUB.SI / SEPARATE PRODUCT DOMAIN</div>
        <h1>Atlas <span>Frameworks</span></h1>
        <p>The Frameworks domain will define the operating models and their relationship to organizations, teams and execution.</p>
      </div>
      <section className="framework-reserve">
        <span className="reserve-orbit">◎</span>
        <div className="eyebrow">SPECIFICATION NOT STARTED</div>
        <h2>Reserved for joint definition.</h2>
        <p>The AtlasHub visual reference includes the labels Traditional, AI-First and AI-Native. Their definitions, selection rules, governance implications and runtime effects have not been specified here. This page deliberately does not infer or implement them.</p>
        <div className="framework-labels"><span>Traditional</span><span>AI-First</span><span>AI-Native</span></div>
        <Link className="text-link" href="/">Return to Workforce <span>↗</span></Link>
      </section>
    </div>
  );
}
