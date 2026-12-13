import { labs } from "../data/labs";
import Menu from "./Menu";
import { contactos } from "../data/content";

export default function Home() {
  return (
    <>
      <Menu />
      <div id="inicio" className="hero">
        <div className="hero-grid">
          <div className="hero-texto">
            <h1>CYBER<br />SECURITY</h1>
            <p>Profesional en formación enfocado en ciberseguridad.</p>
            <p className="lugar">República Dominicana</p>
          </div>
          <div className="retrato">
            <svg viewBox="0 0 1200 827" aria-hidden="true">
              <defs><radialGradient id="halo"><stop offset="0" stopColor="#c9d6f5" /><stop offset="1" stopColor="#c9d6f5" stopOpacity="0" /></radialGradient></defs>
              <circle cx="612" cy="380" r="440" fill="url(#halo)" />
              <circle cx="612" cy="380" r="330" className="aro" />
              <circle cx="612" cy="380" r="425" className="aro fino" />
              <circle cx="612" cy="380" r="520" className="aro tenue" />
              <g className="orbita">
                <circle cx="612" cy="380" r="330" className="arco" />
                <circle cx="942" cy="380" r="8" className="punto" />
              </g>
              <g className="orbita lenta">
                <circle cx="187" cy="380" r="6" className="punto azul" />
                <circle cx="912" cy="79" r="6" className="punto azul" />
              </g>
            </svg>
            <img src="/eudy.webp" alt="Retrato de Eudy De Oleo" />
          </div>
        </div>
        <div className="franja">
          <ul>{labs.map((l) => <li key={l.id}><a href={`/laboratorios/${l.id}`}>{l.nombre} <span aria-hidden="true">→</span></a></li>)}</ul>
        </div>
      </div>

      <main className="ancho">
        <section id="sobre-mi" className="fila aparece">
          <h2>Sobre mí</h2>
          <p className="texto">Soy Eudy De Oleo. Estoy enfocado en desarrollar mis conocimientos en ciberseguridad, fortalecer mis habilidades técnicas y contribuir a la protección de entornos digitales.</p>
        </section>

        <section id="laboratorios" className="fila aparece">
          <h2>Laboratorios</h2>
          <div>
            <p className="texto">Espacio dedicado a la práctica, experimentación y desarrollo de proyectos enfocados en ciberseguridad.</p>
            <a href="/laboratorios/redes" className="destacado">
              <span className="estado">En preparación</span>
              <strong>Primer laboratorio: redes</strong>
              <span>{labs[0].objetivos.join(" · ")}</span>
              <b>Ver el plan →</b>
            </a>
          </div>
        </section>

        <section id="contacto" className="fila aparece">
          <h2>Contacto</h2>
          <ul className="enlaces">
            {contactos.map((c) => (
              <li key={c.nombre}><a href={c.url}>{c.nombre} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="pie ancho">© 2026 Eudy De Oleo. All rights reserved.</footer>
    </>
  );
}
