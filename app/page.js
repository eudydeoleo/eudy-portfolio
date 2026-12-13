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
  SiDocker,
  SiGit,
  SiLinux,
  SiPython,
  SiWireshark,
} from "react-icons/si";

const focusAreas = [
  { icon: <FaCloud />, name: "AWS", level: "En formaciÃ³n" },
  {
    icon: <FaShieldAlt />,
    title: "Cloud Security",
    description: "ProtecciÃ³n de identidades, configuraciones, cargas de trabajo y recursos en la nube.",
  },
  {
    icon: <FaLock />,
    title: "Seguridad de infraestructura",
    description: "Principios de hardening, control de acceso, gestiÃ³n de riesgos y buenas prÃ¡cticas.",
  },
];

const technologies = [
  { icon: <SiLinux />, name: "Linux", level: "Fundamentos" },
  { icon: <FaCloud />, name: "AWS", level: "En formaciÃ³n" },
  { icon: <FaNetworkWired />, name: "Networking", level: "Fundamentos" },
  { icon: <SiDocker />, name: "Docker", level: "En aprendizaje" },
  { icon: <SiGit />, name: "Git", level: "Herramienta" },
  { icon: <SiPython />, name: "Python", level: "Complementario" },
  { icon: <SiWireshark />, name: "Wireshark", level: "En aprendizaje" },
  { icon: <FaServer />, name: "VirtualizaciÃ³n", level: "En formaciÃ³n" },
];

const labs = [
  {
    number: "01",
    title: "CILABOX Â· Home lab",
    category: "VirtualizaciÃ³n e infraestructura",
    description:
      "Laboratorio personal en planificaciÃ³n para practicar virtualizaciÃ³n, administraciÃ³n de sistemas y fundamentos de seguridad de infraestructura.",
    status: "En preparaciÃ³n",
  },
  {
    number: "02",
    title: "Linux Security Lab",
    category: "Linux Â· Hardening",
    description:
      "Ruta prÃ¡ctica para fortalecer sistemas Linux, trabajar con permisos, servicios, registros y controles bÃ¡sicos de seguridad.",
    status: "En preparaciÃ³n",
  },
  {
    number: "03",
    title: "Cloud Security Foundations",
    category: "AWS Â· Seguridad cloud",
    description:
      "PrÃ¡cticas progresivas sobre identidad y acceso, configuraciÃ³n segura de recursos y principios de protecciÃ³n en entornos cloud.",
    status: "En preparaciÃ³n",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar" aria-label="NavegaciÃ³n principal">
        <a className="brand" href="#inicio" aria-label="Eudy De Oleo, inicio">
          <span className="brand-mark">ED</span>
          <span className="brand-name">EUDY DE OLEO</span>
        </a>

        <div className="menu">
          <a href="#perfil">Perfil</a>
          <a href="#enfoque">Enfoque</a>
          <a href="#tecnologias">TecnologÃ­as</a>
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
            Estoy construyendo una base sÃ³lida en Linux, redes, virtualizaciÃ³n y servicios
            en la nube para avanzar hacia la protecciÃ³n de entornos cloud.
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
            <span><strong>Cloud Security</strong><small>Learning Â· Building Â· Securing</small></span>
          </div>
          <div className="visual-caption">SANTO DOMINGO, REPÃšBLICA DOMINICANA</div>
        </div>
      </section>

      <section id="perfil" className="profile-section section-block">
        <div className="section-heading">
          <span className="section-index">01 / PERFIL</span>
          <h2>Construyendo mi camino<br /><span>hacia Cloud Security.</span></h2>
        </div>
        <div className="profile-copy">
          <p>
            Cuento con experiencia en soporte tÃ©cnico y telecomunicaciones, un entorno
            que me ha permitido desarrollar disciplina, resoluciÃ³n de problemas y contacto
            directo con infraestructura tecnolÃ³gica.
          </p>
          <p>
            Mi siguiente etapa profesional estÃ¡ orientada a computaciÃ³n en la nube y
            ciberseguridad. Mi objetivo es especializarme en proteger infraestructuras,
            identidades, servicios y cargas de trabajo alojadas en la nube.
          </p>
          <div className="profile-note"><FaGraduationCap /> FormaciÃ³n continua, prÃ¡ctica de laboratorio y aprendizaje progresivo.</div>
        </div>
      </section>

      <section id="enfoque" className="section-block">
        <div className="section-topline">
          <span className="section-index">02 / ÃREAS DE ENFOQUE</span>
          <span className="section-aside">MI DIRECCIÃ“N PROFESIONAL</span>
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
          <span className="section-index">03 / BASE TECNOLÃ“GICA</span>
          <span className="section-aside">TECNOLOGÃAS Y CONOCIMIENTOS EN DESARROLLO</span>
        </div>
        <div className="section-heading compact-heading">
          <h2>Los fundamentos<br /><span>que estoy fortaleciendo.</span></h2>
          <p>Una base tÃ©cnica que conecta sistemas, infraestructura y seguridad cloud.</p>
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
          <span className="section-index">04 / PRÃCTICA</span>
          <span className="section-aside">APRENDER HACIENDO</span>
        </div>
        <div className="section-heading compact-heading">
          <h2>Laboratorios y<br /><span>proyectos en construcciÃ³n.</span></h2>
          <p>Espacios de prÃ¡ctica que documentarÃ© a medida que avance y complete cada laboratorio.</p>
        </div>
        <div className="lab-grid">
          {labs.map((lab) => (
            <article className="lab-card" key={lab.number}>
              <div className="lab-card-top"><span>{lab.number}</span><span className="lab-status">{lab.status}</span></div>
              <p className="lab-category">{lab.category}</p>
              <h3>{lab.title}</h3>
              <p className="lab-description">{lab.description}</p>
              <div className="lab-footer"><span>DOCUMENTACIÃ“N PRÃ“XIMAMENTE</span><FaArrowRight /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="roadmap section-block">
        <div className="section-topline">
          <span className="section-index">05 / DIRECCIÃ“N</span>
          <span className="section-aside">RUTA DE DESARROLLO</span>
        </div>
        <h2>De los fundamentos<br /><span>a la especializaciÃ³n.</span></h2>
        <div className="roadmap-list">
          <div className="roadmap-item"><span>01</span><div><h3>Fundamentos tÃ©cnicos</h3><p>Linux, redes, sistemas y virtualizaciÃ³n.</p></div><small>BASE</small></div>
          <div className="roadmap-item"><span>02</span><div><h3>ComputaciÃ³n en la nube</h3><p>Servicios cloud, arquitectura y administraciÃ³n de recursos.</p></div><small>FORMACIÃ“N</small></div>
          <div className="roadmap-item"><span>03</span><div><h3>Cloud Security</h3><p>Identidad, controles de seguridad, protecciÃ³n y cumplimiento.</p></div><small>ESPECIALIZACIÃ“N</small></div>
          <div className="roadmap-item"><span>04</span><div><h3>DevSecOps</h3><p>IntegraciÃ³n progresiva de seguridad en procesos y despliegues.</p></div><small>PROYECCIÃ“N</small></div>
        </div>
      </section>

      <footer id="contacto" className="footer">
        <div className="footer-main">
          <span className="section-index">Â¿HABLAMOS?</span>
          <h2>La seguridad cloud<br /><span>empieza con buenos fundamentos.</span></h2>
          <a className="button button-primary" href="mailto:eudydeoleo@icloud.com">eudydeoleo@icloud.com <FaArrowRight /></a>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#inicio"><span className="brand-mark">ED</span><span className="brand-name">EUDY DE OLEO</span></a>
          <span>Cloud Security Â· RepÃºblica Dominicana</span>
          <div className="footer-socials">
            <a href="https://github.com/eudydeoleo" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/eudydo/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
          <span>Â© {new Date().getFullYear()} Eudy De Oleo</span>
        </div>
      </footer>
    </main>
  );
}

