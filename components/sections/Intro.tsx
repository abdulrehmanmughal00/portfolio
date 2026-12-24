import { ArrowUpRight } from "lucide-react";
export default function Intro() {
  return <section className="intro section-pad" id="about">
    <div className="section-label reveal"><span>01 / ABOUT ME</span><span>DEVELOPER · PROBLEM SOLVER</span></div>
    <div className="intro-layout">
      <h2 className="reveal">I build things<br />that <em>work.</em></h2>
      <div className="intro-side reveal"><p>I&apos;m a Full Stack Developer building modern web applications across the frontend and backend. I work with REST APIs, authentication systems and database-backed applications, while also creating responsive, accessible user interfaces. I care about clean architecture, readable code and software that solves real problems.</p><a className="underlined-link" href="#experience">View my approach <ArrowUpRight size={16} /></a></div>
    </div>
    <div className="stat-row reveal">
      <div><strong>Full Stack</strong><span>End-to-end development</span></div>
      <div><strong>Node.js</strong><span>Backend development</span></div>
      <div><strong>REST</strong><span>API architecture</span></div>
      <div><strong>Full Stack</strong><span>End-to-end development</span></div>
    </div>
  </section>;
}
