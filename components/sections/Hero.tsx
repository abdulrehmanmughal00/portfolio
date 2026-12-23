"use client";
import { ArrowDown, ArrowRight, Code2, Database } from "lucide-react";
import HeroScene from "@/components/three/HeroScene";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="pulse-dot" /> AVAILABLE FOR FREELANCE PROJECTS{" "}
            <span className="kicker-line" />
          </div>
          <h1 className="hero-title">
            Building
            <br />
            the <em>backend.</em>
            <br />
            Powering ideas.
          </h1>
          <p className="hero-copy">
            I&apos;m Abdul Rehman, a Full Stack Developer focused on building
            secure APIs, authentication systems and reliable database-driven
            applications.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button button-light">
              Explore my work <ArrowRight size={17} />
            </a>
            <a href="#contact" className="text-link">
              Let&apos;s connect <ArrowDown size={14} />
            </a>
          </div>
          <div className="hero-socials">
            <span className="social-mark">
              <Code2 size={17} />
            </span>
            <span className="social-mark">
              <Database size={17} />
            </span>
            <span>PAKISTAN · AVAILABLE FOR REMOTE WORK</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label">
            <span>PROFILE / 001</span>
            <span>CODE / LOGIC / SYSTEMS</span>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-orbit orbit-three" />
          <div className="scene-glow" />
          <HeroScene />
          <div
            className="hero-photo-placeholder"
            role="img"
            aria-label="Profile photo placeholder"
          >
            <div className="photo-frame">
              <span>YOUR PHOTO</span>
              <strong>AR.</strong>
              <small>ADD YOUR IMAGE</small>
            </div>
          </div>
          <div className="visual-caption">
            <span className="caption-index">N° 01</span>
            <span>Ideas into working products.</span>
            <span className="caption-line" />
          </div>
          <div className="floating-coordinate">
            ABDUL REHMAN
            <br />
            <small>FULL STACK DEVELOPER</small>
          </div>
        </div>
      </div>
      <div className="hero-bottom-rule">
        <span>SCROLL TO EXPLORE</span>
        <span className="rule" />
      </div>
    </section>
  );
}
