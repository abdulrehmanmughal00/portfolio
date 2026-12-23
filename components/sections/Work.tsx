import { ArrowUpRight } from "lucide-react";
const projects = [
  { id: "01", name: "BANKLY / Banking application", type: "Full stack · Authentication · Transactions", cls: "project-amber", word: "BANKLY", detail: "A full-stack banking demo with secure login, account dashboard, transaction history and money transfers." },
  { id: "02", name: "MODENIFY / Shopify storefront", type: "E-commerce · Shopify · Frontend", cls: "project-blue", word: "MODENIFY", detail: "A branded e-commerce storefront focused on clear product discovery and a consistent shopping experience." },
  { id: "03", name: "BACKEND LAB / API projects", type: "Node.js · Express · MongoDB", cls: "project-cream", word: "API LAB", detail: "Backend practice projects covering REST endpoints, schemas, authentication, validation and server-side workflows." },
];
export default function Work() {
  return <section className="work section-pad" id="work">
    <div className="section-label reveal"><span>03 / SELECTED PROJECTS</span><span>BUILDING · LEARNING · SHIPPING</span></div>
    <div className="work-heading reveal"><h2>Work in<br /><em>progress.</em></h2><a href="#contact" className="underlined-link">Have a project in mind? <ArrowUpRight size={16} /></a></div>
    <div className="project-grid">{projects.map((p) => <article className={`project-card ${p.cls}`} key={p.id}><div className="project-art"><div className="project-art-grid" /><div className="project-shape shape-a" /><div className="project-shape shape-b" /><div className="project-word">{p.word}</div><span className="project-stamp">ABDUL REHMAN / PROJECT {p.id}</span><a className="project-open" href="#contact" aria-label={`Ask about ${p.name}`}><ArrowUpRight size={18} /></a></div><div className="project-meta"><div><span>{p.id} / PROJECT</span><h3>{p.name}</h3><p className="project-detail">{p.detail}</p></div><p>{p.type}</p></div></article>)}</div>
    <p className="work-note"><span className="pulse-dot" /> Project descriptions reflect personal and portfolio work; detailed case studies can be added as each project is finalized.</p>
  </section>;
}
