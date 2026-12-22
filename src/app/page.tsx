import Link from "next/link";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Gamepad2,
  Mail,
  Monitor,
  Palette,
} from "lucide-react";
import { portfolio } from "@/components/pixel-os/data";
import "./portfolio.css";
import MobileNavigation from "@/components/MobileNavigation";
import Image from "next/image";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];
const skillGroups = [...new Set(portfolio.skills.map((skill) => skill.group))];
const { projects } = portfolio;

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="pf-section-heading">
      <span className="pf-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <div className="pf-shell">
      <a className="pf-skip" href="#home">
        Skip to content
      </a>
      <header className="pf-header">
        <div className="pf-container pf-nav">
          <Link
            className="pf-brand"
            href="#home"
            aria-label="Lingaraj portfolio home"
          >
            lingaraj<span>.</span>
          </Link>
          <nav aria-label="Main navigation" className="pf-desktop-nav">
            {navigation.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="pf-button pf-nav-cta" href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <MobileNavigation navigation={navigation} />
        </div>
      </header>
      <main id="home">
        <section className="pf-container pf-hero" aria-labelledby="hero-title">
          <div className="pf-hero-copy">
            <div className="pf-eyebrow pf-kicker">
              <span /> HELLO, I’M LINGARAJ
            </div>
            <h1 id="hero-title">
              Designer <span>&amp;</span>
              <br />
              Developer<span>.</span>
            </h1>
            <p className="pf-hero-description">
              I combine creative design with modern web technologies to build
              fast, friendly digital experiences, interactive websites and
              games.
            </p>
            <div className="pf-actions">
              <a className="pf-button" href="#projects">
                Explore my work <ArrowRight size={18} />
              </a>
              <a
                className="pf-button pf-button-outline"
                href="/lingaraj_resume.pdf"
                download
              >
                Resume <ArrowDownToLine size={17} />
              </a>
            </div>
            <div className="pf-socials">
              {portfolio.contact
                .filter((c) => c.icon === "github" || c.icon === "linkedin")
                .map((c) => (
                  <a
                    href={c.url}
                    key={c.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {c.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              <a href="#contact">
                Contact <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="pf-hero-art">
            <Image
              src="/assets/developer-illustration.svg"
              alt="Illustration of a developer at a desk with code, design and game creation tools"
              width="560"
              height="520"
              priority
              unoptimized
            />
            <div className="pf-art-caption">
              <span className="pf-art-dot" /> DESIGN · CODE · PLAY
            </div>
          </div>
        </section>
        <div className="pf-container pf-strip">
          <div>
            <Code2 />
            <span>
              <strong>Web development</strong>
              <small>Modern &amp; responsive</small>
            </span>
          </div>
          <div>
            <Palette />
            <span>
              <strong>Creative design</strong>
              <small>Simple &amp; meaningful</small>
            </span>
          </div>
          <div>
            <Gamepad2 />
            <span>
              <strong>Game development</strong>
              <small>Interactive experiences</small>
            </span>
          </div>
          <a href="#about" aria-label="Explore about section">
            <ArrowDown />
          </a>
        </div>
        <section className="pf-section pf-about" id="about">
          <div className="pf-container pf-about-grid">
            <SectionHeading
              eyebrow="01 / ABOUT ME"
              title="Curiosity meets creativity."
            />
            <div>
              <p className="pf-lead">{portfolio.profile.bio}</p>
              <p>
                I’m a full-stack developer with a passion for creative
                technology, web development and games. I enjoy turning everyday
                ideas into useful and playful experiences.
              </p>
              <div className="pf-facts">
                {portfolio.profile.facts.map((fact) => (
                  <span key={fact}>{fact.trim()}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="pf-section pf-container" id="skills">
          <SectionHeading
            eyebrow="02 / MY TOOLBOX"
            title="Skills & technologies"
            subtitle="The tools I use to design, develop and bring ideas to life."
          />
          <div className="pf-skills-grid">
            {skillGroups.map((group, index) => (
              <article className="pf-skill-card" key={group}>
                <div className="pf-card-index">0{index + 1}</div>
                <h3>{group}</h3>
                <div className="pf-tags">
                  {portfolio.skills
                    .filter((skill) => skill.group === group)
                    .map((skill) => (
                      <span key={skill.name}>{skill.name}</span>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="pf-section pf-projects" id="projects">
          <div className="pf-container">
            <SectionHeading
              eyebrow="03 / SELECTED WORK"
              title="Built with curiosity."
              subtitle="Web experiences, games and experiments, made by me."
            />
            <div className="pf-project-grid">
              {projects.map((project, index) => (
                <article
                  className={`pf-project-card ${index === 0 ? "pf-featured" : ""}`}
                  key={project.title}
                >
                  <div className="pf-project-visual" aria-hidden="true">
                    <span className="pf-project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {index === 0 ? (
                      <div className="pf-coin">
                        F<span>✦</span>
                      </div>
                    ) : project.title.startsWith("GAME") ? (
                      <Gamepad2 />
                    ) : (
                      <Monitor />
                    )}
                    <span className="pf-project-type">
                      {index === 0
                        ? "3D WEB APP"
                        : project.title.startsWith("GAME")
                          ? "GAME"
                          : "WEB PROJECT"}
                    </span>
                  </div>
                  <div className="pf-project-info">
                    <h3>{project.title.replace(/^GAME - /, "")}</h3>
                    <p>{project.description}</p>
                    <div className="pf-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {project.links
                      .filter((link) => link.url.trim())
                      .map((link) => (
                        <a
                          key={link.label}
                          className="pf-project-link"
                          href={link.url.trim()}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label} <ArrowUpRight size={16} />
                        </a>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="pf-section pf-container" id="journey">
          <SectionHeading
            eyebrow="04 / MY JOURNEY"
            title="Experience & education"
          />
          <div className="pf-timeline">
            {portfolio.timeline.map((item) => (
              <article key={item.title}>
                <div className="pf-period">{item.period}</div>
                <div className="pf-timeline-dot" />
                <div className="pf-timeline-content">
                  <h3>{item.title}</h3>
                  <strong>{item.place}</strong>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="pf-contact" id="contact">
          <div className="pf-container">
            <div className="pf-contact-panel">
              <div>
                <span className="pf-eyebrow">05 / LET’S CONNECT</span>
                <h2>
                  Have an idea?
                  <br />
                  Let’s make it happen<span>.</span>
                </h2>
                <p>
                  Get in touch for development, creative projects or
                  collaborations.
                </p>
                <a
                  className="pf-button"
                  href={portfolio.contact.find((c) => c.icon === "mail")?.url}
                >
                  Say hello <Mail size={18} />
                </a>
              </div>
              <div className="pf-contact-links">
                {portfolio.contact.map((c) => (
                  <a
                    key={c.label}
                    href={c.url}
                    target={c.icon === "mail" ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    <span>
                      <strong>{c.label}</strong>
                      <small>{c.value}</small>
                    </span>
                    <ArrowUpRight size={19} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="pf-footer">
        <div className="pf-container">
          <Link className="pf-brand" href="#home">
            lingaraj<span>.</span>
          </Link>
          <p>Designed &amp; developed by Lingaraj Padalingam.</p>
          <Link className="pf-legacy" href="/pixel-os">
            Explore Pixel OS <ArrowUpRight size={14} />
          </Link>
        </div>
      </footer>
    </div>
  );
}
