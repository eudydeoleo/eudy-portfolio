export default function Lab({ lab }) {
  return (
    <main className="ancho lab">
      <a href="/#laboratorios" className="volver">← Laboratorios</a>
      <h1>{lab.nombre}</h1>
      <p className="texto">{lab.area}</p>
      <p className="proximo">{lab.proyectos.length ? "Proyectos publicados" : "En preparación"}</p>
      <section className="fila"><h2>Objetivos planificados</h2><ul>{lab.objetivos.map((o) => <li key={o}>{o}</li>)}</ul></section>
      <section className="fila"><h2>Herramientas previstas</h2><p>{lab.herramientas}</p></section>
      <section className="fila">
        <h2>Proyectos, evidencias y aprendizajes</h2>
        {lab.proyectos.length ? (
          <ul>{lab.proyectos.map((p) => <li key={p.titulo}><a href={p.repositorio}>{p.titulo}</a>: {p.resumen}</li>)}</ul>
        ) : (
          <p>Se publicarán aquí a medida que complete cada práctica.</p>
        )}
      </section>
    </main>
  );
}
