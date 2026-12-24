import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const projects = [
  {
    id: "01",
    name: "M-Apparel Store",
    technologies: ["JavaScript", "TypeScript", "Next.js", "CSS"],
    cls: "project-amber",
    image: "/images/e-com-web.png",
    detail:
      "A modern e-commerce application built with Next.js, TypeScript and CSS, featuring a responsive layout and modern shopping experience.",
    liveUrl: "https://m-apparel-eight.vercel.app/",
  },
  {
    id: "02",
    name: "Modenify – E-commerce Store",
    technologies: ["Shopify", "Liquid", "CSS"],
    cls: "project-blue",
    image: "/images/modenify.png",
    detail:
      "A modern Shopify e-commerce store featuring a clean design, product collections, responsive layouts, and a seamless shopping experience.",
    liveUrl: "https://modenify.com/",
  },
  {
    id: "03",
    name: "Bankly – Banking Application",
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    cls: "project-cream",
    image: "/images/bank-ly.png",
    detail:
      "A full-stack banking application featuring secure authentication, account management, balance tracking, transaction history, and fund transfers with MongoDB transactions and ledger-based accounting.",
    liveUrl: "https://bank-ly.vercel.app/",
  },
];

export default function Work() {
  return (
    <section className="work section-pad" id="work">
      <div className="section-label reveal">
        <span>03 / SELECTED PROJECTS</span>
        <span>BUILDING · LEARNING · SHIPPING</span>
      </div>

      <div className="work-heading reveal">
        <h2>
          Selected
          <br />
          <em>Projects.</em>
        </h2>

        <a href="#contact" className="underlined-link">
          Have a project in mind? <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="project-grid">
        {projects.map((p) => (
          <article className={`project-card ${p.cls}`} key={p.id}>
            <div className="project-art">
              <Image
                src={p.image}
                alt={`${p.name} project screenshot`}
                fill
                sizes="(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 30vw"
                className="project-image"
              />

              <div className="project-art-grid" />
              <span className="project-stamp">
                ABDUL REHMAN / PROJECT {p.id}
              </span>
            </div>

            <div className="project-meta">
              <div>
                <span>{p.id} / PROJECT</span>
                <h3>{p.name}</h3>
                <p className="project-detail">{p.detail}</p>
                <div className="project-tags">
                  {p.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </div>
            <a
              className="project-live"
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${p.name}`}
            >
              Live Demo <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>

      <p className="work-note">
        <span className="pulse-dot" />
        Project descriptions reflect personal and portfolio work; detailed case
        studies can be added as each project is finalized.
      </p>
    </section>
  );
}
