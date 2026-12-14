"use client";
// barra de navegacion de la tienda (en el inicio se dibuja encima de la portada)
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Boton37modo from "@/componentes/comunes/boton37modo";
import { usar37carrito } from "./carrito37compras";

const enlaces37menu = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/vinos", texto: "Vinos" },
  { ruta: "/catas", texto: "Catas" },
  { ruta: "/contacto", texto: "Contacto" },
];

export default function Cabecera37tienda({ nombre37persona }) {
  const ruta37actual = usePathname();
  const [menu37abierto, poner37menu] = useState(false);
  const { cantidad37total, abrir37carrito } = usar37carrito();

  return (
    <header className={`cabecera37tienda ${ruta37actual === "/" ? "cabecera37portada" : ""}`}>
      <nav className="nav37tienda contenedor37ancho" aria-label="Navegación principal">
        <Link className="marca37logo" href="/" aria-label="Tinta, inicio">
          tinta<span>.</span>
        </Link>

        <ul className={`nav37enlaces ${menu37abierto ? "esta37abierto" : ""}`} id="menu37principal">
          {enlaces37menu.map((cada37enlace) => (
            <li key={cada37enlace.ruta}>
              <Link
                href={cada37enlace.ruta}
                aria-current={ruta37actual === cada37enlace.ruta ? "page" : undefined}
                onClick={() => poner37menu(false)}
              >
                {cada37enlace.texto}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav37acciones">
          <Boton37modo />
          <Link className="boton37icono" href="/cuenta" aria-current={ruta37actual === "/cuenta" ? "page" : undefined} aria-label={nombre37persona ? `Mi cuenta (${nombre37persona})` : "Ingresar"}>
            <Icono37svg nombre37icono="usuario" />
            <span className="ocultar37movil">{nombre37persona || "Ingresar"}</span>
          </Link>
          <button type="button" className="boton37icono" onClick={abrir37carrito} aria-label={`Tu selección: ${cantidad37total} botellas`}>
            <Icono37svg nombre37icono="bolsa" />
            <span className="ocultar37movil">Selección</span>
            <b className="contador37numero">{cantidad37total}</b>
          </button>
          <button
            type="button"
            className="boton37icono nav37boton"
            onClick={() => poner37menu(!menu37abierto)}
            aria-label={menu37abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu37abierto}
            aria-controls="menu37principal"
          >
            <Icono37svg nombre37icono={menu37abierto ? "cerrar" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}
