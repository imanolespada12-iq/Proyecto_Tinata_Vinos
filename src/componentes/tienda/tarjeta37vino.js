"use client";
// tarjeta de un vino
// la imagen se divide en dos: a la izquierda el dibujo con el color del tipo de vino
// y a la derecha la foto real. en el medio va un liston segun el precio
// (bronce, plata, oro o platino). abajo: precio, cantidad y boton añadir
import { useState } from "react";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";
import { usar37carrito } from "./carrito37compras";
import { precio37bs, precio37final, liston37vino, stock37bajo } from "@/funciones/formato37datos";

export default function Tarjeta37vino({ datos37vino }) {
  const { agregar37vino } = usar37carrito();
  const [cantidad37elegida, poner37cantidad] = useState(1);
  const [foto37fallo, poner37fallo] = useState(false);

  const nivel37liston = liston37vino(datos37vino.precio);
  const precio37pagar = precio37final(datos37vino);
  const esta37agotado = datos37vino.stock <= 0;

  function sumar37cantidad(cambio37cantidad) {
    const cantidad37nueva = cantidad37elegida + cambio37cantidad;
    if (cantidad37nueva < 1 || cantidad37nueva > datos37vino.stock) return;
    poner37cantidad(cantidad37nueva);
  }

  function enviar37carrito() {
    agregar37vino(datos37vino.id, cantidad37elegida);
    poner37cantidad(1);
  }

  return (
    <article className="tarjeta37vino">
      <div className="tarjeta37imagen">
        {/* mitad izquierda: color del tipo de vino */}
        <div className={`tarjeta37mitad tarjeta37color tipo37${datos37vino.tipo.toLowerCase()}`}>
          <span className="tarjeta37tipo">{datos37vino.tipo}</span>
          <Botella37svg color37vino={datos37vino.color} />
        </div>

        {/* liston del medio */}
        <div className={`tarjeta37liston liston37${nivel37liston}`} title={`Listón ${nivel37liston}`}>
          <span>{nivel37liston}</span>
        </div>

        {/* mitad derecha: foto real */}
        <div className="tarjeta37mitad tarjeta37foto">
          {datos37vino.imagen && !foto37fallo ? (
            <img src={datos37vino.imagen} alt={`Foto de una botella de vino ${datos37vino.tipo.toLowerCase()}`} loading="lazy" onError={() => poner37fallo(true)} />
          ) : (
            <span className="tarjeta37sinfoto">
              <Icono37svg nombre37icono="camara" />
              Foto pronto
            </span>
          )}
        </div>

        <div className="tarjeta37sellos">
          {datos37vino.oferta > 0 && <span className="sello37oferta">-{datos37vino.oferta} %</span>}
          {datos37vino.recomendado && (
            <span className="sello37recomendado">
              <Icono37svg nombre37icono="estrella" /> Recomendado
            </span>
          )}
        </div>
        {datos37vino.stock > 0 && datos37vino.stock <= stock37bajo && <span className="sello37stock">Últimas {datos37vino.stock}</span>}
      </div>

      <div className="tarjeta37datos">
        <p className="tarjeta37region">
          {datos37vino.region}, {datos37vino.uva}
        </p>
        <h3 className="tarjeta37nombre">{datos37vino.nombre}</h3>
        <p className="tarjeta37nota">
          <i style={{ background: datos37vino.color }} />
          {datos37vino.nota}
          <span>{datos37vino.anio}</span>
        </p>

        <div className="tarjeta37precio">
          <strong>{precio37bs(precio37pagar)}</strong>
          {datos37vino.oferta > 0 && <del>{precio37bs(datos37vino.precio)}</del>}
        </div>

        <div className="tarjeta37compra">
          <div className="cantidad37control" aria-label="Cantidad de botellas">
            <button type="button" onClick={() => sumar37cantidad(-1)} disabled={esta37agotado || cantidad37elegida <= 1} aria-label="Una botella menos">
              <Icono37svg nombre37icono="menos" />
            </button>
            <span aria-live="polite">{esta37agotado ? 0 : cantidad37elegida}</span>
            <button type="button" onClick={() => sumar37cantidad(1)} disabled={esta37agotado || cantidad37elegida >= datos37vino.stock} aria-label="Una botella más">
              <Icono37svg nombre37icono="mas" />
            </button>
          </div>
          <button type="button" className="boton37base boton37primario boton37chico" onClick={enviar37carrito} disabled={esta37agotado}>
            <Icono37svg nombre37icono="bolsa-mas" />
            {esta37agotado ? "Agotado" : "Añadir"}
          </button>
        </div>
      </div>
    </article>
  );
}
