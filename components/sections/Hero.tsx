"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";
import HeroScene from "@/components/three/HeroScene";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="pulse-dot" />
            FULL STACK DEVELOPER
            <span className="kicker-line" />
          </div>

          <h1 className="hero-title">
            Building
            <br />
            the <em>full stack.</em>
            <br />
            Powering ideas.
          </h1>

          <p className="hero-copy">
            I&apos;m Abdul Rehman, a Full Stack Developer focused on building
            modern web applications, secure APIs, authentication systems and
            reliable database-driven solutions.
          </p>

          <div className="hero-actions">
            <a href="#work" className="button button-light">
              Explore My Work <ArrowRight size={17} />
            </a>

            <a href="#contact" className="text-link">
              Let&apos;s Connect <ArrowDown size={14} />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/abdulrehmanmughal00"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Abdul Rehman on GitHub"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-rehman-mughal-135992457/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Abdul Rehman on LinkedIn"
            >
              <Linkedin size={17} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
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
            aria-label="Abdul Rehman profile photo"
          >
            <div className="photo-frame">
              <Image
                src="/images/profile.jpeg"
                alt="Abdul Rehman - Full Stack Developer"
                fill
                priority
                sizes="(max-width: 650px) 36vw, (max-width: 900px) 42vw, 25vw"
                className="profile-image"
              />

              <div className="photo-overlay">
                <span>ABDUL REHMAN</span>
                <small>FULL STACK DEVELOPER</small>
              </div>
            </div>
          </div>

          <div className="visual-caption">
            <span className="caption-index">N° 01</span>
            <span>Ideas into working products.</span>
            <span className="caption-line" />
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
