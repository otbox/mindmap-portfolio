"use client";

import Accordion from "@/components/Accordion";
import SiteFooter from "@/components/SiteFooter";

export default function AcademicPage() {
  return (
    <>
      <div className="section" style={{ paddingTop: "clamp(2rem,6vw,5rem)" }}>
        <div className="section-header">
          <span className="section-number">EDU</span>
          <h2 className="section-title">
            Acadêmico <span className="glow">&amp; Pesquisa</span>
          </h2>
          <div className="section-line" />
        </div>
        <div
          style={{
            maxWidth: "70ch",
            marginBottom: "var(--space-12)",
            color: "var(--color-text-muted)",
            fontSize: "var(--text-base)",
            lineHeight: 1.9,
          }}
        >
          Atividades acadêmicas na{" "}
          <em style={{ color: "var(--neon-cyan)", fontStyle: "normal" }}>Unicamp</em> que vão além
          da sala de aula — unindo ciência, tecnologia e impacto social.
        </div>

        <div className="academic-section reveal">
          <div className="academic-label">{"// Projeto de Pesquisa"}</div>
          <h3 className="academic-title">Em Desenvolvimento</h3>
          <p className="academic-body">
            Projeto de pesquisa acadêmica em andamento na Unicamp. Em breve mais detalhes sobre
            tema, metodologia e resultados.
          </p>
          <div className="academic-tags">
            <span className="academic-tag">Unicamp</span>
            <span className="academic-tag">Pesquisa</span>
            <span className="academic-tag">2026</span>
          </div>
          <Accordion>
            <div className="detail-row">
              <div className="detail-item">
                <span className="detail-label">Instituição</span>
                <span className="detail-value">Unicamp — TADS</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Ano</span>
                <span className="detail-value">2026</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className="detail-value">Em andamento</span>
              </div>
            </div>
            <p>Detalhes do projeto serão adicionados em breve. Fique de olho!</p>
          </Accordion>
        </div>

        <div className="academic-section reveal">
          <div className="academic-label">{"// Projeto de Extensão"}</div>
          <h3 className="academic-title">Tecnologia para Crianças</h3>
          <p className="academic-body">
            Trabalho de extensão universitária focado em levar tecnologia e pensamento
            computacional para crianças. Um projeto que une formação técnica com responsabilidade
            social.
          </p>
          <div className="academic-tags">
            <span className="academic-tag">Extensão</span>
            <span className="academic-tag">Educação</span>
            <span className="academic-tag">Impacto Social</span>
            <span className="academic-tag">Unicamp</span>
          </div>
          <Accordion>
            <div className="detail-row">
              <div className="detail-item">
                <span className="detail-label">Público</span>
                <span className="detail-value">Crianças</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Área</span>
                <span className="detail-value">Educação Tech</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Vínculo</span>
                <span className="detail-value">Unicamp</span>
              </div>
            </div>
            <p>
              Este projeto de extensão está sendo desenvolvido com foco em democratizar o acesso à
              tecnologia desde a infância, estimulando o pensamento lógico e criativo através de
              atividades práticas e lúdicas.
            </p>
          </Accordion>
        </div>

        <div className="academic-section reveal">
          <div className="academic-label">{"// Formação"}</div>
          <h3 className="academic-title">Trajetória Educacional</h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-6)",
              marginTop: "var(--space-4)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--neon-cyan)",
                  fontSize: "var(--text-sm)",
                  letterSpacing: "0.1em",
                  marginBottom: "var(--space-1)",
                }}
              >
                2024 — Presente
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                  fontSize: "var(--text-base)",
                  marginBottom: "var(--space-2)",
                }}
              >
                Análise e Desenvolvimento de Sistemas — Unicamp
              </div>
              <p className="academic-body">
                Graduação em TADS com foco em arquitetura de software, engenharia de sistemas e
                projetos aplicados. Participação em pesquisa e extensão universitária.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--neon-magenta)",
                  fontSize: "var(--text-sm)",
                  letterSpacing: "0.1em",
                  marginBottom: "var(--space-1)",
                }}
              >
                2022 — 2023
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                  fontSize: "var(--text-base)",
                  marginBottom: "var(--space-2)",
                }}
              >
                Técnico em TI — Escolas Padre Anchieta
              </div>
              <p className="academic-body">
                Formação técnica integrada ao ensino médio: HTML, CSS, JavaScript, Java, C#, SQL
                Server, Arduino, Redes. TCC com projeto IoT real.
              </p>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
