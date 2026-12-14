"use client";
// quinta division del inicio: recomendaciones
// la persona elige el momento y le mostramos una sola botella con el porque
import { useState } from "react";
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";
import { Boton37agregar } from "./carrito37compras";
import { precio37bs, precio37final, liston37vino } from "@/funciones/formato37datos";

export default function Recomendador37vinos({ lista37momentos }) {
  const [numero37momento, poner37momento] = useState(0);
  const momento37elegido = lista37momentos[numero37momento];
  const vino37sugerido = momento37elegido?.vino;

  if (!momento37elegido) return null;

  return (
    <div className="reco37caja">
      <div className="reco37lista" role="group" aria-label="Elige el momento">
        {lista37momentos.map((cada37momento, numero37cada) => (
          <button key={cada37momento.titulo} type="button" className="reco37opcion" aria-pressed={numero37cada === numero37momento} onClick={() => poner37momento(numero37cada)}>
            <Icono37svg nombre37icono={cada37momento.icono} />
            <span>
              <strong>{cada37momento.titulo}</strong>
              <small>{cada37momento.vino.nombre}</small>
            </span>
            <Icono37svg nombre37icono="flecha-der" />
          </button>
        ))}
      </div>

      <div className="reco37resultado" key={vino37sugerido.id} aria-live="polite">
        <div className={`reco37dibujo reco37${liston37vino(vino37sugerido.precio)}`}>
          <Botella37svg color37vino={vino37sugerido.color} />
        </div>
        <div className="reco37texto">
          <p className="reco37antes">Para {momento37elegido.titulo.toLowerCase()} te recomendamos</p>
          <h3>{vino37sugerido.nombre}</h3>
          <p className="texto37suave">
            {vino37sugerido.tipo}, {vino37sugerido.uva}, {vino37sugerido.region} {vino37sugerido.anio}
          </p>
          <p className="reco37porque">
            <Icono37svg nombre37icono="estrella" />
            {momento37elegido.razon}
          </p>
          <div className="reco37compra">
            <strong>{precio37bs(precio37final(vino37sugerido))}</strong>
            <Boton37agregar datos37vino={vino37sugerido} />
            <Link className="enlace37flecha" href={`/vinos?tipo=${vino37sugerido.tipo}`}>
              Ver más {vino37sugerido.tipo.toLowerCase()}s
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
