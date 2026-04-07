import { LandingMotion } from "@/components/LandingMotion";

export default function Home() {
  return (
    <>
      <header className="hero-shell">
        <nav className="nav">
          <a className="logo" href="#">
            Junior<span>Net</span>
          </a>
          <div className="nav-links">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#roles">Roles</a>
            <a href="#workspace">Workspace</a>
          </div>
          <div className="nav-actions">
            <button className="btn btn-ghost">Iniciar sesión</button>
            <button className="btn btn-primary">Crear cuenta</button>
          </div>
        </nav>

        <section className="hero">
          <h1>
            La plataforma donde los juniors construyen sus propias{" "}
            <span>startups.</span>
          </h1>
          <p>Conectá con otros desarrolladores, armá equipo y construí algo real.</p>
        </section>

        <section
          className="motion-flow reveal"
          id="workspace"
          aria-label="Flujo visual de JuniorNet"
        >
          <div className="motion-line" />
          <article className="motion-card is-left">
            <span className="motion-index">01</span>
            <strong>Publicás una idea</strong>
            <p>Contás qué querés construir y qué roles necesita el equipo.</p>
          </article>
          <article className="motion-card is-right">
            <span className="motion-index">02</span>
            <strong>Builders se postulan</strong>
            <p>Juniors con skills compatibles piden sumarse al proyecto.</p>
          </article>
          <article className="motion-card is-left">
            <span className="motion-index">03</span>
            <strong>Hacés match</strong>
            <p>Elegís con quién construir y se arma el equipo.</p>
          </article>
          <article className="motion-card is-right">
            <span className="motion-index">04</span>
            <strong>Se abre el workspace</strong>
            <p>Chat, tareas y proyecto real para el portafolio.</p>
          </article>
        </section>
      </header>

      <section className="section" id="como-funciona">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="section-label">Cómo funciona</div>
            <h2>De idea a producto, con un flujo simple.</h2>
          </div>
          <div className="flow">
            <article className="flow-card reveal">
              <div className="flow-num">01</div>
              <h3>Elegí tu punto de partida</h3>
              <p>
                Entrá como Founder si tenés una idea, o como Builder si querés
                sumarte a un proyecto existente.
              </p>
            </article>
            <article className="flow-card reveal">
              <div className="flow-num">02</div>
              <h3>Conectá con el equipo correcto</h3>
              <p>
                La idea muestra qué roles necesita y cada junior se postula según
                sus skills y disponibilidad.
              </p>
            </article>
            <article className="flow-card reveal">
              <div className="flow-num">03</div>
              <h3>Construí algo que puedas mostrar</h3>
              <p>
                El equipo trabaja con chat y tareas; cuando el proyecto avanza,
                queda como evidencia en tu portafolio.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section alt" id="roles">
        <div className="section-inner">
          <div className="section-head reveal">
            <div className="section-label">Dos caminos</div>
            <h2>Elegí cómo querés empezar a construir.</h2>
          </div>
          <div className="paths">
            <article className="path-card founder reveal">
              <span className="path-chip">Founder</span>
              <h3>Tengo una idea.</h3>
              <p>
                Publicá el proyecto, contá qué problema resuelve y definí qué
                roles necesitás para construirlo.
              </p>
            </article>
            <article className="path-card builder reveal">
              <span className="path-chip">Builder</span>
              <h3>Quiero sumarme.</h3>
              <p>
                Explorá ideas, postulate según tus skills y empezá a ganar
                experiencia real construyendo en equipo.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="final-cta reveal">
          <div className="constellation" aria-label="Red de roles conectados en JuniorNet">
            <svg
              className="connection-svg"
              viewBox="0 0 820 420"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line className="connection-line" x1="410" y1="210" x2="410" y2="28" />
              <line className="connection-line" x1="410" y1="210" x2="740" y2="166" />
              <line className="connection-line" x1="410" y1="210" x2="612" y2="380" />
              <line className="connection-line" x1="410" y1="210" x2="208" y2="380" />
              <line className="connection-line" x1="410" y1="210" x2="80" y2="166" />
            </svg>
            <div className="core-node">
              <div>
                <div className="core-mark">JN</div>
                <div className="core-word">
                  Junior<span>Net</span>
                </div>
              </div>
            </div>
            <div className="role-node node-idea">
              <strong>Idea</strong>
              <span>punto de partida</span>
            </div>
            <div className="role-node node-team">
              <strong>Equipo</strong>
              <span>juniors conectados</span>
            </div>
            <div className="role-node node-skills">
              <strong>Skills</strong>
              <span>roles reales</span>
            </div>
            <div className="role-node node-workspace">
              <strong>Workspace</strong>
              <span>chat y tareas</span>
            </div>
            <div className="role-node node-portfolio">
              <strong>Portafolio</strong>
              <span>evidencia real</span>
            </div>
          </div>
          <h2>Las ideas se vuelven experiencia cuando se construyen.</h2>
          <p>Encontrá el equipo para llevar una idea del papel al producto.</p>
          <div className="final-actions">
            <a className="btn btn-primary" href="#">
              Quiero crear
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="logo">
            Junior<span>Net</span>
          </div>
          <span>El garaje digital de la próxima generación tech.</span>
        </div>
      </footer>

      <LandingMotion />
    </>
  );
}
