"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import TypewriterHero from "@/components/TypewriterHero";
import Cube from "@/components/portfolio/Cube";
import SiteFooter from "@/components/SiteFooter";
import ImageCarousel, { resolveProjectImages } from "@/components/ImageCarousel";

interface ApiProject {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
}

const FALLBACK_PROJECTS: ApiProject[] = [
  {
    id: "estufa",
    title: "Gestão de Estufa",
    description:
      "Sistema IoT de monitoramento em tempo real com Arduino coletando temperatura e umidade, controlando dispositivos automaticamente. Web + App mobile com API PHP e banco MySQL.",
    githubUrl: "https://github.com/otbox/TCC",
    liveUrl: "https://estufa-5414b.web.app/",
  },
  {
    id: "ecommerce",
    title: "Ecommerce Simples",
    description:
      "Plataforma de vendas com React, API PHP e MySQL. Solução criativa para armazenamento de imagens via IMGBB com compressão automática — orçamento zero de infraestrutura.",
    liveUrl: "https://loja-705b4.web.app/",
  },
  {
    id: "spotify",
    title: "Spotify Downloader",
    description:
      "Downloader de playlists Spotify com busca via API oficial, servidor Node.js + FFmpeg + yt-dlp, tudo containerizado com Docker. Frontend em React.",
    githubUrl: "https://github.com/otbox",
  },
];

const TAGS: Record<string, string> = {
  estufa: "IoT · Full-Stack",
  ecommerce: "E-commerce · Full-Stack",
  spotify: "Automação · DevOps",
};

const TIMELINE = [
  {
    year: "2021",
    magenta: false,
    title: "Início na Programação",
    body: "Durante a pandemia, começou a explorar desenvolvimento web por conta própria. Primeiros passos com HTML e CSS em cursos online — o início de tudo.",
  },
  {
    year: "2022",
    magenta: true,
    title: "Ensino Técnico — Escolas Padre Anchieta",
    body: "Formação técnica integrada em TI: HTML, CSS, JavaScript, Java, C#, SQL Server, Arduino e Redes de Computadores.",
  },
  {
    year: "2023",
    magenta: false,
    title: "TCC — Gestão de Estufa",
    body: "Projeto final integrando React, React Native, PHP, MySQL e Arduino num sistema IoT real de controle ambiental automatizado.",
  },
  {
    year: "2024",
    magenta: true,
    title: "ADS — Unicamp",
    body: "Ingresso em Análise e Desenvolvimento de Sistemas na Unicamp (TADS). Aprofundamento em TypeScript, Docker, arquitetura e full-stack.",
  },
  {
    year: "2025",
    magenta: false,
    title: "Mercado & Stack de Produção",
    body: "Evolução para Next.js, TypeScript avançado, CI/CD no GitLab, containers Docker e início do backend com Laravel/PHP.",
  },
  {
    year: "2026 — Agora",
    magenta: true,
    title: "Full-Stack + Pesquisa Acadêmica",
    body: "Atuando como desenvolvedor full-stack com foco em performance. Em paralelo, desenvolvendo projeto de pesquisa na Unicamp e extensão com crianças.",
  },
];

const SKILLS = [
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css3/1572B6" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/ffffff" },
  { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
  { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
  { name: "Linux", icon: "https://cdn.simpleicons.org/linux/ffffff" },
  { name: "Arduino", icon: "https://cdn.simpleicons.org/arduino/00979D" },
  { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 5.1 18 5.4 18 5.4c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  );
}

function LiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function HomePage() {
  const [projects, setProjects] = useState<ApiProject[]>(FALLBACK_PROJECTS);

  useEffect(() => {
    fetch("/api/projects/list")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects?.length) setProjects(data.projects);
      })
      .catch(() => undefined);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-bg-glow" />
        <div className="hero-content">
          <div>
            <p className="hero-label">{"// Full-Stack Developer — Limeira/SP"}</p>
            <h1 className="hero-name">
              <span className="chroma-name" data-text="Otávio">
                Otávio
              </span>
              <br />
              <span className="chroma-name" data-text="Cruz" style={{ animationDelay: "0.5s" }}>
                Cruz
              </span>
            </h1>
            <TypewriterHero />
            <p className="hero-desc">
              Desenvolvedor apaixonado por transformar lógica em interfaces. Graduando em ADS na{" "}
              <strong style={{ color: "var(--color-text)" }}>Unicamp</strong>, com foco em
              React/Next.js, TypeScript, Docker e arquitetura de software.
            </p>
            <div className="hero-badges">
              <span className="badge">React</span>
              <span className="badge">Next.js</span>
              <span className="badge">TypeScript</span>
              <span className="badge magenta">Laravel</span>
              <span className="badge magenta">PHP</span>
              <span className="badge">Docker</span>
              <span className="badge">Node.js</span>
              <span className="badge magenta">Arduino</span>
            </div>
            <div className="hero-cta">
              <Link href="/projects" className="btn-primary">
                Ver Projetos
              </Link>
              <a
                href="https://github.com/otbox"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                GitHub
              </a>
            </div>
          </div>
          <Cube />
        </div>
      </section>

      <div className="section">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">
            Projetos em <span className="glow">Destaque</span>
          </h2>
          <div className="section-line" />
        </div>
        <div className="projects-grid">
          {projects.slice(0, 6).map((project, index) => {
            const images = resolveProjectImages(project.imageUrls, project.imageUrl);
            return (
            <div className="project-card reveal" key={project.id}>
              {images.length > 0 && (
                <div style={{ margin: "-1.5rem -1.5rem 1rem", borderRadius: "var(--radius-md) var(--radius-md) 0 0", overflow: "hidden" }}>
                  <ImageCarousel images={images} alt={project.title} width={400} height={160} />
                </div>
              )}
              <div className="project-card-top">
                <span className="project-tag">
                  {TAGS[project.id] ?? (index % 2 === 0 ? "Full-Stack" : "Web")}
                </span>
                <div className="project-links">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <GitHubIcon />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live">
                      <LiveIcon />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>
            );
          })}
        </div>
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <Link href="/projects" className="btn-primary">
            Abrir Mind Map de Projetos →
          </Link>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">
            Linha do <span className="glow">Tempo</span>
          </h2>
          <div className="section-line" />
        </div>
        <div className="timeline">
          {TIMELINE.map((item) => (
            <div className="timeline-item" key={item.year}>
              <div className={`timeline-dot${item.magenta ? " magenta" : ""}`} />
              <div className={`timeline-year${item.magenta ? " magenta" : ""}`}>{item.year}</div>
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-body">{item.body}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <span className="section-number">03</span>
          <h2 className="section-title">
            Stack de <span className="glow">Tecnologias</span>
          </h2>
          <div className="section-line" />
        </div>
        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div className="skill-item reveal" key={skill.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={skill.icon} alt={skill.name} width={36} height={36} loading="lazy" />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
        <div className="social-row">
          <a
            href="https://www.linkedin.com/in/otávio-marques-cruz-0774912aa"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
          <a
            href="https://github.com/otbox"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </div>

      <SiteFooter withCaffeine />
    </>
  );
}
