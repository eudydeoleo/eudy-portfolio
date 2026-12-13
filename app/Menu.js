"use client";
import { useEffect } from "react";
import { iniciarMenu } from "./spy";

export default function Menu() {
  useEffect(() => iniciarMenu(), []);
  return (
    <header className="menu">
      <a href="#inicio" className="marca"><b className="largo">Eudy De Oleo</b><b className="corto">EDO</b><span>.</span></a>
      <nav className="capsula">
        <i className="indicador" aria-hidden="true" />
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#laboratorios">Laboratorios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}
