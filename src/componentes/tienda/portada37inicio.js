"use client";
// primera division del inicio: la portada
// tintos = modo tinta (oscuro) / claros = modo blanca (claro)
// a la derecha hay una caja de vinos con los mas vendidos: al tocar una botella, sale de la caja
import { useState } from "react";
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";
import { usar37modo } from "@/componentes/comunes/proveedor37modo";
import { Boton37agregar } from "./carrito37compras";
import { precio37bs, precio37final } from "@/funciones/formato37datos";

export default function Portada37inicio({ tintos37populares, claros37populares }) {
  const { modo37actual, cambiar37modo } = usar37modo();
  const lista37vinos = modo37actual === "tinta" ? tintos37populares : claros37populares;
  const [numero37elegido, poner37elegido] = useState(0);

  // si cambia el modo (tintos / claros) se vuelve a la primera botella
  const [modo37anterior, poner37anterior] = useState(modo37actual);
  if (modo37actual !== modo37anterior) {
    poner37anterior(modo37actual);
    poner37elegido(0);
  }

  const vino37elegido = lista37vinos[numero37elegido] || lista37vinos[0];

  function mover37botella(paso37numero) {
    poner37elegido((numero37elegido + paso37numero + lista37vinos.length) % lista37vinos.length);
  }

  return (
    <section className="portada37inicio">
      <div className="liquido37forma liquido37uno" aria-hidden="true" />
      <div className="liquido37forma liquido37dos" aria-hidden="true" />

      <div className="portada37contenido contenedor37ancho">
        <div className="portada37texto">
          <p className="portada37antes">Tienda de vinos con envíos a toda Bolivia</p>
          <h1>
            Vinos para
            <br />
            <em>cada ocasión.</em>
          </h1>
          <p className="portada37intro">Tintos, blancos, rosados y espumantes. Elige tus botellas y te escribimos para coordinar el pago y la entrega.</p>
          <div className="portada37botones">
            <Link className="boton37base boton37primario" href="/vinos">
              Ver vinos <Icono37svg nombre37icono="flecha-der" />
            </Link>
            <Link className="enlace37flecha" href="/catas">
              Próximas catas
            </Link>
          </div>
        </div>

        {vino37elegido && (
          <div className="portada37escena">
            <div className="portada37halo" aria-hidden="true" />
            <p className="caja37titulo">Los más vendidos. Toca una botella.</p>

            {/* caja de vinos */}
            <div className="caja37vinos" style={{ "--caja37cantidad": lista37vinos.length }}>
              <div className="caja37fondo" aria-hidden="true" />
              <div className="caja37fila" role="group" aria-label="Botellas más vendidas">
                {lista37vinos.map((cada37vino, numero37vino) => (
                  <button
                    key={cada37vino.id}
                    type="button"
                    className="caja37botella"
                    aria-pressed={numero37vino === numero37elegido}
                    aria-label={`${cada37vino.nombre}, puesto ${numero37vino + 1} en ventas`}
                    onClick={() => poner37elegido(numero37vino)}
                  >
                    <Botella37svg color37vino={cada37vino.color} />
                  </button>
                ))}
              </div>
              <div className="caja37frente" aria-hidden="true">
                <div className="caja37numeros">
                  {lista37vinos.map((cada37vino, numero37vino) => (
                    <span key={cada37vino.id} className={numero37vino === numero37elegido ? "caja37activo" : ""}>
                      {numero37vino + 1}
                    </span>
                  ))}
                </div>
                <span className="caja37sello">
                  tinta<b>.</b> bodega
                </span>
              </div>
            </div>

            {/* ficha del vino elegido */}
            <div className="portada37ficha" aria-live="polite">
              <p>
                Puesto {numero37elegido + 1} en ventas, {vino37elegido.vendidas} {vino37elegido.vendidas === 1 ? "botella vendida" : "botellas vendidas"}
              </p>
              <h2>{vino37elegido.nombre}</h2>
              <span className="ficha37detalle">
                {vino37elegido.tipo}, {vino37elegido.uva} {vino37elegido.anio}
              </span>
              <span className="ficha37precio">
                {precio37bs(precio37final(vino37elegido))}
                {vino37elegido.oferta > 0 && <del>{precio37bs(vino37elegido.precio)}</del>}
              </span>
              <Boton37agregar datos37vino={vino37elegido} />
            </div>
          </div>
        )}

        <div className="portada37controles">
          <div className="selector37familia" role="group" aria-label="Familia de vino y modo de color">
            <button type="button" aria-pressed={modo37actual === "tinta"} onClick={() => cambiar37modo("tinta")}>
              <i style={{ background: "var(--color37sangre)" }} />
              Tintos <small>modo tinta</small>
            </button>
            <button type="button" aria-pressed={modo37actual === "blanca"} onClick={() => cambiar37modo("blanca")}>
              <i style={{ background: "var(--color37espuma)" }} />
              Claros <small>modo blanca</small>
            </button>
          </div>
          {lista37vinos.length > 1 && (
            <div className="flechas37control">
              <button type="button" onClick={() => mover37botella(-1)} aria-label="Botella anterior">
                <Icono37svg nombre37icono="flecha-izq" />
              </button>
              <span>
                {String(numero37elegido + 1).padStart(2, "0")} / {String(lista37vinos.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => mover37botella(1)} aria-label="Botella siguiente">
                <Icono37svg nombre37icono="flecha-der" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
