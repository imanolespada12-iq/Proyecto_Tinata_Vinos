"use client";
// menu de filtros del catalogo
// se marcan las cosas que buscas como en una lista y se aplican con el boton "aplicar"
// es un formulario normal: al aplicar, los filtros viajan en la direccion (?tipo=...&max=...)
import { useState } from "react";
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { tipos37vino, plural37tipo, precio37bs } from "@/funciones/formato37datos";

export default function Filtros37vinos({ filtros37actuales, precio37minimo, precio37maximo }) {
  const [precio37tope, poner37tope] = useState(filtros37actuales.max || precio37maximo);
  const [panel37abierto, poner37panel] = useState(false);

  return (
    <div className="filtros37caja">
      <button type="button" className="boton37base boton37linea filtros37abrir" aria-expanded={panel37abierto} aria-controls="panel37filtros" onClick={() => poner37panel(!panel37abierto)}>
        <Icono37svg nombre37icono="filtro" /> {panel37abierto ? "Ocultar filtros" : "Mostrar filtros"}
      </button>

      <form id="panel37filtros" className={`filtros37panel ${panel37abierto ? "esta37abierto" : ""}`} action="/vinos">
        {/* busqueda basica */}
        <label className="filtros37bloque">
          <span className="filtros37titulo">Buscar</span>
          <span className="buscador37campo">
            <Icono37svg nombre37icono="buscar" />
            <input type="search" className="control37campo control37redondo" name="q" defaultValue={filtros37actuales.q} placeholder="Nombre, tipo o uva" />
          </span>
        </label>

        {/* lo que buscas: recomendaciones y ofertas */}
        <fieldset className="filtros37bloque">
          <legend className="filtros37titulo">Lo que buscas</legend>
          <div className="filtros37chips">
            <label className="chip37opcion">
              <input type="checkbox" name="recomendados" value="si" defaultChecked={filtros37actuales.recomendados} />
              <span>
                <Icono37svg nombre37icono="estrella" /> Recomendados
              </span>
            </label>
            <label className="chip37opcion">
              <input type="checkbox" name="ofertas" value="si" defaultChecked={filtros37actuales.ofertas} />
              <span>
                <Icono37svg nombre37icono="etiqueta" /> Ofertas de hoy
              </span>
            </label>
          </div>
        </fieldset>

        {/* tipo: se pueden marcar varios */}
        <fieldset className="filtros37bloque">
          <legend className="filtros37titulo">Tipo</legend>
          <div className="filtros37chips">
            {tipos37vino.map((cada37tipo) => (
              <label key={cada37tipo} className="chip37opcion">
                <input type="checkbox" name="tipo" value={cada37tipo} defaultChecked={filtros37actuales.tipos.includes(cada37tipo)} />
                <span>
                  <i className={`punto37tipo tipo37${cada37tipo.toLowerCase()}`} /> {plural37tipo[cada37tipo]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* precio maximo con la linea y el punto */}
        <div className="filtros37bloque">
          <label className="filtros37titulo" htmlFor="precio37linea">
            Precio máximo
          </label>
          <p className="filtros37valor">Hasta {precio37bs(precio37tope)}</p>
          <input
            id="precio37linea"
            className="precio37linea"
            type="range"
            name="max"
            min={precio37minimo}
            max={precio37maximo}
            step="10"
            value={precio37tope}
            onChange={(evento37cambio) => poner37tope(Number(evento37cambio.target.value))}
            style={{ "--precio37lleno": `${((precio37tope - precio37minimo) / (precio37maximo - precio37minimo || 1)) * 100}%` }}
          />
          <div className="filtros37extremos">
            <span>{precio37bs(precio37minimo)}</span>
            <span>{precio37bs(precio37maximo)}</span>
          </div>
        </div>

        {/* orden */}
        <fieldset className="filtros37bloque">
          <legend className="filtros37titulo">Ordenar</legend>
          <div className="filtros37chips">
            <label className="chip37opcion">
              <input type="radio" name="orden" value="" defaultChecked={!filtros37actuales.orden} />
              <span>Más vendidos</span>
            </label>
            <label className="chip37opcion">
              <input type="radio" name="orden" value="menor" defaultChecked={filtros37actuales.orden === "menor"} />
              <span>Precio: menor a mayor</span>
            </label>
            <label className="chip37opcion">
              <input type="radio" name="orden" value="mayor" defaultChecked={filtros37actuales.orden === "mayor"} />
              <span>Precio: mayor a menor</span>
            </label>
          </div>
        </fieldset>

        <div className="filtros37botones">
          <button type="submit" className="boton37base boton37primario">
            <Icono37svg nombre37icono="check" /> Aplicar
          </button>
          <Link className="boton37base boton37linea" href="/vinos">
            Limpiar
          </Link>
        </div>
      </form>
    </div>
  );
}
