import {
  ArrowUpRight,
  Server,
  ShieldCheck,
  Database,
  PanelsTopLeft,
  Code2,
  FileCode2,
  Terminal,
  Layers,
  GitBranch,
  Globe,
  Send,
  Blocks,
  LockKeyhole,
  Braces,
} from "lucide-react";

const services = [
  {
    no: "01",
    icon: Server,
    title: "Backend development",
    text: "Scalable server-side applications, structured business logic and maintainable backend architecture.",
    tags: "NODE.JS · EXPRESS.JS · NESTJS",
  },
  {
    no: "02",
    icon: ShieldCheck,
    title: "Authentication & security",
    text: "Registration, login, JWT-based authentication, protected routes, password hashing and access control.",
    tags: "JWT · BCRYPT · AUTHORIZATION",
  },
  {
    no: "03",
    icon: Database,
    title: "Database design",
    text: "MongoDB data models, Mongoose schemas, relationships, validation and reliable CRUD operations.",
    tags: "MONGODB · MONGOOSE · DATA MODELING",
  },
  {
    no: "04",
    icon: PanelsTopLeft,
    title: "Full stack applications",
    text: "Connecting robust APIs with responsive interfaces to deliver complete web applications.",
    tags: "REACT · NEXT.JS · TYPESCRIPT",
  },
];

const skills = [
  { name: "HTML", icon: Code2, category: "Frontend" },
  { name: "CSS", icon: Braces, category: "Frontend" },
  { name: "JavaScript", icon: FileCode2, category: "Core" },
  { name: "TypeScript", icon: Code2, category: "Core" },
  { name: "React", icon: Blocks, category: "Frontend" },
  { name: "Next.js", icon: Globe, category: "Frontend" },
  { name: "Node.js", icon: Terminal, category: "Backend" },
  { name: "Express.js", icon: Server, category: "Backend" },
  { name: "NestJS", icon: Layers, category: "Backend" },
  { name: "REST APIs", icon: Braces, category: "Backend" },
  { name: "MongoDB", icon: Database, category: "Database" },
  { name: "Mongoose", icon: Database, category: "Database" },
  { name: "JWT Auth", icon: LockKeyhole, category: "Security" },
  { name: "Git & GitHub", icon: GitBranch, category: "Tools" },
  { name: "Postman", icon: Send, category: "Tools" },
];

const skillLevels = [
  { name: "JavaScript", level: "Core language", percentage: 90 },
  { name: "TypeScript", level: "Application development", percentage: 85 },
  { name: "Node.js", level: "Backend development", percentage: 85 },
  { name: "Express.js", level: "API development", percentage: 85 },
  { name: "NestJS", level: "Backend framework", percentage: 75 },
  { name: "MongoDB", level: "Database development", percentage: 85 },
  {
    name: "REST API Development",
    level: "Backend architecture",
    percentage: 90,
  },
  { name: "React & Next.js", level: "Frontend development", percentage: 90 },
];

export default function Services() {
  return (
    <section className="services section-pad" id="skills">
      <div className="section-label reveal">
        <span>02 / SKILLS & EXPERTISE</span>
        <span>BACKEND FIRST · FULL STACK DELIVERY</span>
      </div>

      <div className="services-heading reveal">
        <h2>
          What I bring
          <br />
          <em>to the build.</em>
        </h2>
        <p>
          My core focus is backend engineering, supported by the frontend skills
          needed to ship complete web products.
        </p>
      </div>

      <div className="service-list">
        {services.map((s) => {
          const Icon = s.icon;

          return (
            <article className="service-item" key={s.no}>
              <span className="service-no">{s.no}</span>

              <div className="service-icon">
                <Icon size={23} strokeWidth={1.25} />
              </div>

              <div className="service-main">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service-tags">{s.tags}</span>
              </div>

              <a
                href="#contact"
                className="service-arrow"
                aria-label={`Discuss ${s.title}`}
              >
                <ArrowUpRight size={20} />
              </a>
            </article>
          );
        })}
      </div>

      <div className="tech-stack reveal">
        <div className="skills-heading">
          <span>TECHNOLOGIES I WORK WITH</span>
          <p>My development toolkit</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <article className="skill-card" key={skill.name}>
                <div className="skill-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <div className="skill-info">
                  <h3>{skill.name}</h3>
                  <span>{skill.category}</span>
                </div>

                <ArrowUpRight className="skill-arrow" size={16} />
              </article>
            );
          })}
        </div>

        <div className="skill-levels">
          <div className="skills-heading">
            <span>CORE DEVELOPMENT AREAS</span>
            <p>Backend focused · Full stack capable</p>
          </div>

          <div className="skill-level-grid">
            {skillLevels.map((skill) => (
              <div className="skill-level" key={skill.name}>
                <div className="skill-level-top">
                  <span>{skill.name}</span>
                  <small>{skill.percentage}%</small>
                </div>

                <p>{skill.level}</p>

                <div className="skill-level-line">
                  <span style={{ width: `${skill.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
