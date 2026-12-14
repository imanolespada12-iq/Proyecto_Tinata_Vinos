"use client";
// las catas como en la vida real: cada una es una caja de vino con su botella,
// unidas por una cuerda y ordenadas de la mas cercana a la mas lejana.
// cada caja tiene un boton para ver mas informacion
import { useState } from "react";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";
import { reservar37cata } from "@/acciones/acciones37tienda";
import { precio37bs, fecha37texto } from "@/funciones/formato37datos";

// color de la botella segun el tipo de vino de la cata
const botella37color = { Tinto: "#6c0716", Blanco: "#d8c77b", Rosado: "#e39a94", Espumante: "#e8d690" };

export default function Linea37catas({ lista37catas, cata37inicial }) {
  const [id37abierta, poner37abierta] = useState(cata37inicial);

  return (
    <ol className="linea37catas">
      {lista37catas.map((cada37cata, numero37cata) => {
        const esta37abierta = id37abierta === cada37cata.id;
        const cupos37libres = cada37cata.cupos - cada37cata.inscritos;
        return (
          <li key={cada37cata.id} className={`linea37paso ${esta37abierta ? "esta37abierto" : ""}`}>
            {/* caja de vino con la fecha */}
            <div className="linea37caja">
              <Botella37svg color37vino={botella37color[cada37cata.tipo] || "#6c0716"} />
              <span className="linea37fecha">
                <b>{fecha37texto(cada37cata.fecha, { day: "numeric" })}</b>
                {fecha37texto(cada37cata.fecha, { month: "short" })}
              </span>
            </div>

            <div className="linea37info">
              <p className="linea37cuando">{numero37cata === 0 ? `La más cercana, ${cada37cata.cuando}` : cada37cata.cuando}</p>
              <h3>{cada37cata.titulo}</h3>
              <p className="linea37meta">
                <span>
                  <Icono37svg nombre37icono="reloj" /> {cada37cata.hora}
                </span>
                <span>
                  <Icono37svg nombre37icono="lugar" /> {cada37cata.lugar}
                </span>
              </p>
              <button
                type="button"
                className="boton37base boton37linea boton37chico"
                aria-expanded={esta37abierta}
                aria-controls={`detalle37cata${cada37cata.id}`}
                onClick={() => poner37abierta(esta37abierta ? null : cada37cata.id)}
              >
                <Icono37svg nombre37icono={esta37abierta ? "cerrar" : "info"} />
                {esta37abierta ? "Cerrar información" : "Ver más información"}
              </button>

              {esta37abierta && (
                <div className="linea37detalle" id={`detalle37cata${cada37cata.id}`}>
                  <p>{cada37cata.descripcion}</p>
                  <ul className="linea37datos">
                    <li>
                      <Icono37svg nombre37icono="calendario" /> {fecha37texto(cada37cata.fecha, { weekday: "long", day: "numeric", month: "long" })}
                    </li>
                    <li>
                      <Icono37svg nombre37icono="ticket" /> {cada37cata.precio ? precio37bs(cada37cata.precio) : "Gratis"} por persona
                    </li>
                    <li>
                      <Icono37svg nombre37icono="copa" /> Vino {cada37cata.tipo.toLowerCase()}
                    </li>
                  </ul>
                  <div className="cupos37barra" aria-hidden="true">
                    <span style={{ width: `${(cada37cata.inscritos / cada37cata.cupos) * 100}%` }} />
                  </div>
                  <p className="texto37suave cupos37texto">
                    {cada37cata.inscritos} de {cada37cata.cupos} lugares reservados
                  </p>
                  <div className="linea37reserva">
                    {cada37cata.reservada ? (
                      <span className="estado37etiqueta estado37exito">Tienes un lugar reservado</span>
                    ) : (
                      <>
                        <span className={`estado37etiqueta ${cupos37libres > 0 ? "estado37exito" : "estado37error"}`}>
                          {cupos37libres > 0 ? `${cupos37libres} cupos libres` : "Sin cupos"}
                        </span>
                        <form action={reservar37cata}>
                          <input type="hidden" name="id37cata" value={cada37cata.id} />
                          <button className="boton37base boton37primario boton37chico" disabled={cupos37libres <= 0}>
                            Reservar lugar
                          </button>
                        </form>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
