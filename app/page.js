import Image from "next/image";
import {
  FaArrowRight,
  FaCloud,
  FaGithub,
  FaGraduationCap,
  FaInstagram,
  FaLock,
  FaNetworkWired,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiAmazonaws,
  SiDocker,
  SiGit,
  SiLinux,
  SiPython,
  SiWireshark,
} from "react-icons/si";

const focusAreas = [
  {
    icon: <FaCloud />,
    title: "Cloud & virtualización",
    description: "Fundamentos de infraestructura cloud, servicios, recursos y entornos virtualizados.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cloud Security",
    description: "Protección de identidades, configuraciones, cargas de trabajo y recursos en la nube.",
  },
  {
    icon: <FaLock />,
    title: "Seguridad de infraestructura",
    description: "Principios de hardening, control de acceso, gestión de riesgos y buenas prácticas.",
  },
];

const technologies = [
  { icon: <SiLinux />, name: "Linux", level: "Fundamentos" },
  { icon: <SiAmazonaws />, name: "AWS", level: "En formación" },
  { icon: <FaNetworkWired />, name: "Networking", level: "Fundamentos" },
  { icon: <SiDocker />, name: "Docker", level: "En aprendizaje" },
  { icon: <SiGit />, name: "Git", level: "Herramienta" },
  { icon: <SiPython />, name: "Python", level: "Complementario" },
  { icon: <SiWireshark />, name: "Wireshark", level: "En aprendizaje" },
  { icon: <FaServer />, name: "Virtualización", level: "En formación" },
];

const labs = [
  {
    number: "01",
    title: "CILABOX · Home lab",
    category: "Virtualización e infraestructura",
    description:
      "Laboratorio personal en planificación para practicar virtualización, administración de sistemas y fundamentos de seguridad de infraestructura.",
    status: "En preparación",
  },
  {
    number: "02",
    title: "Linux Security Lab",
    category: "Linux · Hardening",
    description:
      "Ruta práctica para fortalecer sistemas Linux, trabajar con permisos, servicios, registros y controles básicos de seguridad.",
    status: "En preparación",
  },
  {
    number: "03",
    title: "Cloud Security Foundations",
    category: "AWS · Seguridad cloud",
    description:
      "Prácticas progresivas sobre identidad y acceso, configuración segura de recursos y principios de protección en entornos cloud.",
    status: "En preparación",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Eudy De Oleo, inicio">
          <span className="brand-mark">ED</span>
          <span className="brand-name">EUDY DE OLEO</span>
        </a>

        <div className="menu">
          <a href="#perfil">Perfil</a>
          <a href="#enfoque">Enfoque</a>
          <a href="#tecnologias">Tecnologías</a>
          <a href="#laboratorios">Laboratorios</a>
          <a href="#contacto" className="nav-contact">Contacto <FaArrowRight /></a>
        </div>
      </nav>

      <section id="inicio" className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> CLOUD & CYBERSECURITY</div>
          <p className="hero-kicker">PORTAFOLIO PROFESIONAL</p>
          <h1>Eudy<br /><span>De Oleo.</span></h1>
          <h2>Cloud Security <span className="muted-separator">/</span> Seguridad en la nube</h2>
          <p className="hero-description">
            Enfocado en desarrollar una carrera en seguridad de infraestructura cloud.
            Estoy construyendo una base sólida en Linux, redes, virtualización y servicios
            en la nube para avanzar hacia la protección de entornos cloud.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#laboratorios">Explorar mi ruta <FaArrowRight /></a>
            <a className="button button-ghost" href="mailto:eudydeoleo@icloud.com">Contactarme</a>
          </div>

          <div className="social-links">
            <a href="https://github.com/eudydeoleo" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub /> <span>GitHub</span>
            </a>
            <a href="https://www.instagram.com/eudydo/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram /> <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="portrait-frame">
            <Image
              src="/eudy.png"
              alt="Retrato de Eudy De Oleo"
              width={800}
              height={900}
              priority
              className="hero-image"
            />
          </div>
          <div className="floating-label">
            <span className="floating-icon"><FaShieldAlt /></span>
            <span><strong>Cloud Security</strong><small>Learning · Building · Securing</small></span>
          </div>
          <div className="visual-caption">SANTO DOMINGO, REPÚBLICA DOMINICANA</div>
        </div>
      </section>

      <section id="perfil" className="profile-section section-block">
        <div className="section-heading">
          <span className="section-index">01 / PERFIL</span>
          <h2>Construyendo mi camino<br /><span>hacia Cloud Security.</span></h2>
        </div>
        <div className="profile-copy">
          <p>
            Cuento con experiencia en soporte técnico y telecomunicaciones, un entorno
            que me ha permitido desarrollar disciplina, resolución de problemas y contacto
            directo con infraestructura tecnológica.
          </p>
          <p>
            Mi siguiente etapa profesional está orientada a computación en la nube y
            ciberseguridad. Mi objetivo es especializarme en proteger infraestructuras,
            identidades, servicios y cargas de trabajo alojadas en la nube.
          </p>
          <div className="profile-note"><FaGraduationCap /> Formación continua, práctica de laboratorio y aprendizaje progresivo.</div>
        </div>
      </section>

      <section id="enfoque" className="section-block">
        <div className="section-topline">
          <span className="section-index">02 / ÁREAS DE ENFOQUE</span>
          <span className="section-aside">MI DIRECCIÓN PROFESIONAL</span>
        </div>
        <div className="focus-grid">
          {focusAreas.map((item, index) => (
            <article className="focus-card" key={item.title}>
              <span className="card-number">0{index + 1}</span>
              <div className="focus-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="tecnologias" className="section-block tech-section">
        <div className="section-topline">
          <span className="section-index">03 / BASE TECNOLÓGICA</span>
          <span className="section-aside">TECNOLOGÍAS Y CONOCIMIENTOS EN DESARROLLO</span>
        </div>
        <div className="section-heading compact-heading">
          <h2>Los fundamentos<br /><span>que estoy fortaleciendo.</span></h2>
          <p>Una base técnica que conecta sistemas, infraestructura y seguridad cloud.</p>
        </div>
        <div className="tech-grid">
          {technologies.map((tech) => (
            <div className="tech-card" key={tech.name}>
              <span className="tech-icon">{tech.icon}</span>
              <span className="tech-name">{tech.name}</span>
              <span className="tech-level">{tech.level}</span>
            </div>
          ))}
        </div>
        <p className="disclaimer">Los niveles indican mi etapa de aprendizaje actual; no representan certificaciones profesionales.</p>
      </section>

      <section id="laboratorios" className="section-block labs-section">
        <div className="section-topline">
          <span className="section-index">04 / PRÁCTICA</span>
          <span className="section-aside">APRENDER HACIENDO</span>
        </div>
        <div className="section-heading compact-heading">
          <h2>Laboratorios y<br /><span>proyectos en construcción.</span></h2>
          <p>Espacios de práctica que documentaré a medida que avance y complete cada laboratorio.</p>
        </div>
        <div className="lab-grid">
          {labs.map((lab) => (
            <article className="lab-card" key={lab.number}>
              <div className="lab-card-top"><span>{lab.number}</span><span className="lab-status">{lab.status}</span></div>
              <p className="lab-category">{lab.category}</p>
              <h3>{lab.title}</h3>
              <p className="lab-description">{lab.description}</p>
              <div className="lab-footer"><span>DOCUMENTACIÓN PRÓXIMAMENTE</span><FaArrowRight /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="roadmap section-block">
        <div className="section-topline">
          <span className="section-index">05 / DIRECCIÓN</span>
          <span className="section-aside">RUTA DE DESARROLLO</span>
        </div>
        <h2>De los fundamentos<br /><span>a la especialización.</span></h2>
        <div className="roadmap-list">
          <div className="roadmap-item"><span>01</span><div><h3>Fundamentos técnicos</h3><p>Linux, redes, sistemas y virtualización.</p></div><small>BASE</small></div>
          <div className="roadmap-item"><span>02</span><div><h3>Computación en la nube</h3><p>Servicios cloud, arquitectura y administración de recursos.</p></div><small>FORMACIÓN</small></div>
          <div className="roadmap-item"><span>03</span><div><h3>Cloud Security</h3><p>Identidad, controles de seguridad, protección y cumplimiento.</p></div><small>ESPECIALIZACIÓN</small></div>
          <div className="roadmap-item"><span>04</span><div><h3>DevSecOps</h3><p>Integración progresiva de seguridad en procesos y despliegues.</p></div><small>PROYECCIÓN</small></div>
        </div>
      </section>

      <footer id="contacto" className="footer">
        <div className="footer-main">
          <span className="section-index">¿HABLAMOS?</span>
          <h2>La seguridad cloud<br /><span>empieza con buenos fundamentos.</span></h2>
          <a className="button button-primary" href="mailto:eudydeoleo@icloud.com">eudydeoleo@icloud.com <FaArrowRight /></a>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#inicio"><span className="brand-mark">ED</span><span className="brand-name">EUDY DE OLEO</span></a>
          <span>Cloud Security · República Dominicana</span>
          <div className="footer-socials">
            <a href="https://github.com/eudydeoleo" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/eudydo/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
          <span>© {new Date().getFullYear()} Eudy De Oleo</span>
        </div>
      </footer>
    </main>
  );
}
