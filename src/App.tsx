import { useState, useEffect, useRef } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerShadow, setHeaderShadow] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderShadow(window.pageYOffset > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(
      ".info-card, .team-card, .service-card, .timeline-item"
    );
    elements.forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(20px)";
      (el as HTMLElement).style.transition =
        "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header
        className="header"
        style={{
          boxShadow: headerShadow ? "0 4px 20px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <nav className="navbar">
          <div className="container">
            <a className="logo" onClick={() => scrollTo("inicio")}>
              <span className="logo-icon">📱</span>
              <span className="logo-text">
                Conecta<span className="highlight">Sénior</span>
              </span>
            </a>
            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
              <li><a onClick={() => scrollTo("inicio")}>Início</a></li>
              <li><a onClick={() => scrollTo("projeto")}>O Projeto</a></li>
              <li><a onClick={() => scrollTo("equipa")}>A Equipa</a></li>
              <li><a onClick={() => scrollTo("cronograma")}>Cronograma</a></li>
              <li><a onClick={() => scrollTo("servicos")}>Serviços</a></li>
            </ul>
            <button
              className="menu-toggle"
              aria-label="Abrir menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="inicio" className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Projeto Académico 2025</span>
            <h1>
              Plataforma para ensinar{" "}
              <span className="highlight">idosos</span> a utilizar{" "}
              <span className="highlight">serviços digitais</span>
            </h1>
            <p className="hero-description">
              O ConectaSénior é uma plataforma inovadora que visa capacitar a
              população sénior no uso de serviços digitais essenciais, promovendo
              a inclusão digital e a autonomia.
            </p>
            <div className="hero-buttons">
              <a className="btn btn-primary" onClick={() => scrollTo("projeto")}>
                Conhecer o Projeto
              </a>
              <a className="btn btn-secondary" onClick={() => scrollTo("equipa")}>
                A Nossa Equipa
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-icon">👴👵</div>
              <div className="hero-card-text">Inclusão Digital para Todos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Ficha de Identificação */}
      <section id="projeto" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Ficha de Identificação</span>
            <h2>Sobre o Projeto</h2>
            <p>Informações gerais sobre o grupo e o tema do projeto</p>
          </div>
          <div className="info-grid">
            <div className="info-card">
              <div className="info-card-icon">🎯</div>
              <h3>Tema do Projeto</h3>
              <p>Plataforma para ensinar idosos a utilizar serviços digitais</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">👥</div>
              <h3>Nome do Grupo</h3>
              <p>ConectaSénior</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">🎓</div>
              <h3>Objetivo</h3>
              <p>
                Promover a literacia digital da população sénior através de guias
                ilustrados e tutoriais interativos
              </p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">💡</div>
              <h3>Problemática</h3>
              <p>
                Muitos idosos sentem dificuldades em aceder a serviços digitais
                essenciais do dia-a-dia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipa */}
      <section id="equipa" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">A Nossa Equipa</span>
            <h2>Elementos do Grupo e Funções</h2>
            <p>Conheça os membros da equipa ConectaSénior e as suas responsabilidades</p>
          </div>
          <div className="team-grid">
            {/* David */}
            <div className="team-card">
              <div className="team-card-header">
                <div className="team-avatar">
                  <span>D</span>
                </div>
                <div className="team-role-badge">Coordenador</div>
              </div>
              <div className="team-card-body">
                <h3>David</h3>
                <p className="team-function">
                  Coordenador e Responsável pela Comunicação
                </p>
                <ul className="team-tasks">
                  <li>📋 Gestão dos prazos do projeto</li>
                  <li>📂 Organização das tarefas do grupo</li>
                  <li>📞 Contacto com a professora</li>
                  <li>👤 Contacto com eventuais utilizadores de teste</li>
                </ul>
              </div>
            </div>
            {/* Afonso */}
            <div className="team-card">
              <div className="team-card-header">
                <div className="team-avatar afonso">
                  <span>A</span>
                </div>
                <div className="team-role-badge researcher">Investigador</div>
              </div>
              <div className="team-card-body">
                <h3>Afonso L.</h3>
                <p className="team-function">Investigador</p>
                <ul className="team-tasks">
                  <li>🔍 Levantamento dos serviços digitais essenciais</li>
                  <li>📊 Identificação das principais dificuldades dos idosos</li>
                  <li>📝 Análise de requisitos da plataforma</li>
                  <li>📚 Pesquisa de boas práticas em inclusão digital</li>
                </ul>
              </div>
            </div>
            {/* Rafael */}
            <div className="team-card">
              <div className="team-card-header">
                <div className="team-avatar rafael">
                  <span>R</span>
                </div>
                <div className="team-role-badge designer">Designer</div>
              </div>
              <div className="team-card-body">
                <h3>Rafael</h3>
                <p className="team-function">Designer / Apresentação</p>
                <ul className="team-tasks">
                  <li>🎨 Desenvolvimento do aspecto visual da plataforma</li>
                  <li>🖼️ Criação dos guias ilustrados</li>
                  <li>📽️ Preparação da apresentação final</li>
                  <li>✨ Design de experiência do utilizador (UX)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Serviços Essenciais</span>
            <h2>Serviços Digitais a Abordar</h2>
            <p>
              Principais serviços digitais que os idosos necessitam de aprender a
              utilizar
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏥</div>
              <h3>SNS 24</h3>
              <p>
                Acesso à linha de saúde, marcação de consultas e consulta do
                histórico médico online.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">💰</div>
              <h3>Portal das Finanças</h3>
              <p>
                Consulta de IRS, pagamento de impostos e emissão de recibos
                verdes.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📹</div>
              <h3>Videochamadas</h3>
              <p>
                Utilização de aplicações como Zoom, Skype ou WhatsApp Video para
                contacto com família.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏦</div>
              <h3>Homebanking</h3>
              <p>
                Consultar saldo, fazer transferências e pagar serviços através da
                aplicação do banco.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📧</div>
              <h3>Email</h3>
              <p>
                Criar e utilizar uma conta de email para comunicações oficiais e
                pessoais.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛒</div>
              <h3>Compras Online</h3>
              <p>
                Fazer encomendas de supermercado e outros produtos pela internet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cronograma */}
      <section id="cronograma" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Planeamento</span>
            <h2>Cronograma das Ações</h2>
            <p>Fases e etapas planeadas para o desenvolvimento do projeto</p>
          </div>
          <div className="timeline-container">
            {/* Fase 1 */}
            <div className="timeline-item">
              <div className="timeline-marker">1</div>
              <div className="timeline-content">
                <div className="timeline-date">Fase 1 — Investigação</div>
                <h3>Levantamento e Análise</h3>
                <ul>
                  <li>Identificação dos serviços digitais mais utilizados por idosos</li>
                  <li>Entrevistas e inquéritos para perceber dificuldades</li>
                  <li>Análise de plataformas existentes</li>
                  <li>Definição de requisitos da plataforma</li>
                </ul>
                <span className="timeline-responsible">
                  Responsável: Afonso L.
                </span>
              </div>
            </div>
            {/* Fase 2 */}
            <div className="timeline-item">
              <div className="timeline-marker">2</div>
              <div className="timeline-content">
                <div className="timeline-date">Fase 2 — Design</div>
                <h3>Criação Visual e Prototipagem</h3>
                <ul>
                  <li>Desenvolvimento da identidade visual da plataforma</li>
                  <li>Criação de wireframes e protótipos</li>
                  <li>Design dos guias ilustrados passo-a-passo</li>
                  <li>Testes de usabilidade com utilizadores-alvo</li>
                </ul>
                <span className="timeline-responsible">
                  Responsável: Rafael
                </span>
              </div>
            </div>
            {/* Fase 3 */}
            <div className="timeline-item">
              <div className="timeline-marker">3</div>
              <div className="timeline-content">
                <div className="timeline-date">Fase 3 — Desenvolvimento</div>
                <h3>Construção da Plataforma</h3>
                <ul>
                  <li>Implementação da plataforma web</li>
                  <li>Integração dos tutoriais e guias interativos</li>
                  <li>Adaptação para acessibilidade (letras grandes, contraste)</li>
                  <li>Testes funcionais</li>
                </ul>
                <span className="timeline-responsible">
                  Responsável: Equipa Completa
                </span>
              </div>
            </div>
            {/* Fase 4 */}
            <div className="timeline-item">
              <div className="timeline-marker">4</div>
              <div className="timeline-content">
                <div className="timeline-date">Fase 4 — Testes</div>
                <h3>Validação com Utilizadores</h3>
                <ul>
                  <li>Sessões de teste com idosos voluntários</li>
                  <li>Recolha de feedback e sugestões de melhoria</li>
                  <li>Ajustes finais na plataforma</li>
                  <li>Documentação dos resultados</li>
                </ul>
                <span className="timeline-responsible">
                  Responsável: David (coordenação)
                </span>
              </div>
            </div>
            {/* Fase 5 */}
            <div className="timeline-item">
              <div className="timeline-marker">5</div>
              <div className="timeline-content">
                <div className="timeline-date">Fase 5 — Apresentação</div>
                <h3>Entrega e Apresentação Final</h3>
                <ul>
                  <li>Preparação da apresentação final</li>
                  <li>Elaboração do relatório do projeto</li>
                  <li>Apresentação à professora e turma</li>
                  <li>Reflexão sobre o processo e aprendizagens</li>
                </ul>
                <span className="timeline-responsible">
                  Responsável: Rafael (design) + Equipa
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-icon">📱</span>
              <span className="logo-text">
                Conecta<span className="highlight">Sénior</span>
              </span>
              <p>Promover a inclusão digital da população sénior</p>
            </div>
            <div className="footer-links">
              <h4>Navegação</h4>
              <ul>
                <li><a onClick={() => scrollTo("inicio")}>Início</a></li>
                <li><a onClick={() => scrollTo("projeto")}>O Projeto</a></li>
                <li><a onClick={() => scrollTo("equipa")}>A Equipa</a></li>
                <li><a onClick={() => scrollTo("cronograma")}>Cronograma</a></li>
              </ul>
            </div>
            <div className="footer-team">
              <h4>Equipa</h4>
              <ul>
                <li>David — Coordenador</li>
                <li>Afonso L. — Investigador</li>
                <li>Rafael — Designer</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; 2025 ConectaSénior — Projeto Académico. Todos os direitos
              reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
