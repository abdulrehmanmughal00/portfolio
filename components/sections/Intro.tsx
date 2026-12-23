import { ArrowUpRight } from "lucide-react";
export default function Intro() {
  return <section className="intro section-pad" id="about">
    <div className="section-label reveal"><span>01 / ABOUT ME</span><span>DEVELOPER · PROBLEM SOLVER</span></div>
    <div className="intro-layout">
      <h2 className="reveal">I build things<br />that <em>work.</em></h2>
      <div className="intro-side reveal"><p>I&apos;m a Full Stack Developer with a strong backend focus. I build RESTful APIs, authentication flows and database-backed applications, while also working across modern frontend tools to deliver complete products. I care about clean architecture, readable code and software that solves real problems.</p><a className="underlined-link" href="#experience">View my experience <ArrowUpRight size={16} /></a></div>
    </div>
    <div className="stat-row reveal">
      <div><strong>2+ yrs</strong><span>Freelance experience</span></div>
      <div><strong>Node.js</strong><span>Backend development</span></div>
      <div><strong>REST</strong><span>API architecture</span></div>
      <div><strong>Full Stack</strong><span>End-to-end development</span></div>
    </div>
  </section>;
}
