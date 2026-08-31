import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <>
      <div className="section" style={{ paddingTop: "clamp(2rem,6vw,5rem)" }}>
        <div className="section-header">
          <span className="section-number">00</span>
          <h2 className="section-title">
            Sobre <span className="glow">Mim</span>
          </h2>
          <div className="section-line" />
        </div>
        <div style={{ maxWidth: "70ch", marginBottom: "var(--space-12)" }}>
          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: "var(--text-base)",
              lineHeight: 1.9,
            }}
          >
            Além do terminal e do editor, tem uma pessoa curiosa que gosta tanto de desmontar um
            motor quanto de montar um circuito. Sou movido pela curiosidade — dentro e fora do
            código.
          </p>
        </div>
        <div className="about-grid">
          <div>
            <div className="about-card reveal">
              <span className="about-card-icon">🚗</span>
              <div className="about-card-title">Mecânica & Carros</div>
              <p>
                Apaixonado por automóveis e manutenção automotiva. Gosto de entender como as coisas
                funcionam por baixo do capô — tanto nos carros quanto nos sistemas que programo.
              </p>
            </div>
            <div className="about-card reveal" style={{ marginTop: "var(--space-4)" }}>
              <span className="about-card-icon">🔌</span>
              <div className="about-card-title">Eletrônica & IoT</div>
              <p>
                Eletrônica e projetos com Arduino e sensores são meu playground físico. A ideia de
                conectar o mundo digital ao físico é o que me levou a criar o projeto da estufa.
              </p>
            </div>
          </div>
          <div>
            <div className="about-card reveal">
              <span className="about-card-icon">🍳</span>
              <div className="about-card-title">Culinária</div>
              <p>
                Cozinhar é uma forma de criatividade fora da tela. Seguir uma receita como um
                algoritmo, ajustar os parâmetros ao gosto — há mais lógica na cozinha do que parece.
              </p>
            </div>
            <div className="about-card reveal" style={{ marginTop: "var(--space-4)" }}>
              <span className="about-card-icon">📡</span>
              <div className="about-card-title">Smart Devices</div>
              <p>
                Curioso por automação residencial, dispositivos inteligentes e o universo de gadgets
                conectados. Sempre explorando o que há de novo no ecossistema IoT.
              </p>
            </div>
          </div>
        </div>
        <div style={{ marginTop: "var(--space-12)" }}>
          <div className="section-header">
            <span className="section-number">—</span>
            <h3 className="section-title" style={{ fontSize: "var(--text-lg)" }}>
              O que me move
            </h3>
            <div className="section-line" />
          </div>
          <ul className="hobbies-list">
            <li>Aprender continuamente — backend, machine learning e visão computacional</li>
            <li>Resolver problemas complexos de performance e arquitetura de sistemas</li>
            <li>Construir coisas que existam de verdade — hardware, IoT, automação física</li>
            <li>
              Explorar a intersecção entre desenvolvimento de software e o mundo físico
            </li>
            <li>Contribuir com projetos que impactem pessoas reais</li>
          </ul>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
