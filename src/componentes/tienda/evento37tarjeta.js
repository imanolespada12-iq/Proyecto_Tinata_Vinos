// tarjetas pequeñas para la cuarta division del inicio (ofertas y catas)
// las dos usan la misma estructura: un cuadro a la izquierda y el texto a la derecha
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { Boton37agregar } from "./carrito37compras";
import { precio37bs, precio37final, fecha37texto } from "@/funciones/formato37datos";

export function Oferta37tarjeta({ datos37vino }) {
  return (
    <article className="evento37tarjeta">
      <div className="evento37cuadro evento37oferta">
        <b>-{datos37vino.oferta}%</b>
        <small>hoy</small>
      </div>
      <div className="evento37cuerpo">
        <h3>{datos37vino.nombre}</h3>
        <p className="evento37meta">
          <span>
            {datos37vino.tipo}, {datos37vino.uva}
          </span>
          <span>{datos37vino.region}</span>
        </p>
        <div className="evento37pie">
          <span className="evento37precio">
            <strong>{precio37bs(precio37final(datos37vino))}</strong>
            <del>{precio37bs(datos37vino.precio)}</del>
          </span>
          <Boton37agregar datos37vino={datos37vino} />
        </div>
      </div>
    </article>
  );
}

export function Cata37tarjeta({ datos37cata }) {
  const cupos37libres = datos37cata.cupos - datos37cata.inscritos;
  return (
    <article className="evento37tarjeta">
      <div className="evento37cuadro">
        <b>{fecha37texto(datos37cata.fecha, { day: "numeric" })}</b>
        <small>{fecha37texto(datos37cata.fecha, { month: "short" })}</small>
      </div>
      <div className="evento37cuerpo">
        <h3>{datos37cata.titulo}</h3>
        <p className="evento37meta">
          <span>
            <Icono37svg nombre37icono="reloj" /> {datos37cata.hora}
          </span>
          <span>
            <Icono37svg nombre37icono="lugar" /> {datos37cata.lugar}
          </span>
        </p>
        <div className="evento37pie">
          <span className={`estado37etiqueta ${cupos37libres > 0 ? "estado37exito" : "estado37error"}`}>
            {cupos37libres > 0 ? `${cupos37libres} cupos libres` : "Sin cupos"}
          </span>
          <Link className="enlace37flecha" href={`/catas?cata=${datos37cata.id}`}>
            Ver detalles <Icono37svg nombre37icono="flecha-der" />
          </Link>
        </div>
      </div>
    </article>
  );
}
