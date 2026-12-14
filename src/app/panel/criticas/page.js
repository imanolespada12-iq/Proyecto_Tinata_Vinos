// criticas: calificaciones que dejan los visitantes (solo las ve el administrador)
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Boton37borrar from "@/componentes/panel/boton37borrar";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Estrellas37fila from "@/componentes/comunes/estrellas37fila";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { todas37calificaciones, resumen37visitas } from "@/funciones/registro37sitio";
import { borrar37critica } from "@/acciones/acciones37panel";

export const metadata = { title: "Críticas" };

const avisos37criticas = { eliminada: "Crítica eliminada." };

function fecha37critica(texto37iso) {
  return new Date(texto37iso).toLocaleString("es-BO", { timeZone: "America/La_Paz", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default async function pagina37criticas({ searchParams }) {
  await pedir37admin();
  const parametros37url = await searchParams;
  const [criticas37lista, visitas37sitio] = await Promise.all([todas37calificaciones(), resumen37visitas()]);

  const total37criticas = criticas37lista.length;
  const promedio37estrellas = total37criticas ? criticas37lista.reduce((suma37total, cada37critica) => suma37total + cada37critica.estrellas, 0) / total37criticas : 0;
  const cuenta37estrellas = [5, 4, 3, 2, 1].map((numero37estrella) => ({
    estrellas: numero37estrella,
    cantidad: criticas37lista.filter((cada37critica) => cada37critica.estrellas === numero37estrella).length,
  }));
  const maximo37cantidad = Math.max(...cuenta37estrellas.map((cada37fila) => cada37fila.cantidad), 1);

  // cuantas veces eligieron cada aspecto
  const aspectos37cuenta = {};
  for (const cada37critica of criticas37lista) {
    for (const cada37aspecto of cada37critica.aspectos || []) aspectos37cuenta[cada37aspecto] = (aspectos37cuenta[cada37aspecto] || 0) + 1;
  }
  const aspectos37orden = Object.entries(aspectos37cuenta).sort((fila37a, fila37b) => fila37b[1] - fila37a[1]);

  return (
    <>
      <h1 className="titulo37panel">Críticas</h1>
      <Aviso37mensaje tipo37aviso="ok">{avisos37criticas[parametros37url.aviso]}</Aviso37mensaje>
      <p className="texto37suave">Cada visitante califica una sola vez.</p>

      <div className="rejilla37panel">
        <section className="caja37panel columna37cuatro" aria-labelledby="titulo37promedio">
          <div className="caja37cabecera">
            <h2 id="titulo37promedio">Promedio</h2>
          </div>
          <p className="criticas37promedio">
            {total37criticas ? promedio37estrellas.toFixed(1) : "—"}
            <small> / 5</small>
          </p>
          <Estrellas37fila valor37estrellas={Math.round(promedio37estrellas)} tamano37clase="estrellas37grandes" />
          <p className="texto37suave">
            {total37criticas} {total37criticas === 1 ? "crítica" : "críticas"} · {visitas37sitio.unicos} visitantes
          </p>
        </section>

        <section className="caja37panel columna37cuatro" aria-labelledby="titulo37reparto">
          <div className="caja37cabecera">
            <h2 id="titulo37reparto">Por estrellas</h2>
          </div>
          <ul className="criticas37reparto">
            {cuenta37estrellas.map((cada37fila) => (
              <li key={cada37fila.estrellas}>
                <span>{cada37fila.estrellas} ★</span>
                <span className="criticas37barra">
                  <span style={{ width: `${(cada37fila.cantidad / maximo37cantidad) * 100}%` }} />
                </span>
                <span>{cada37fila.cantidad}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="caja37panel columna37cuatro" aria-labelledby="titulo37aspectos">
          <div className="caja37cabecera">
            <h2 id="titulo37aspectos">Lo que gustó</h2>
          </div>
          {aspectos37orden.length ? (
            <ul className="criticas37reparto">
              {aspectos37orden.map(([nombre37aspecto, cantidad37aspecto]) => (
                <li key={nombre37aspecto}>
                  <span>{nombre37aspecto}</span>
                  <span className="criticas37barra">
                    <span style={{ width: `${(cantidad37aspecto / aspectos37orden[0][1]) * 100}%` }} />
                  </span>
                  <span>{cantidad37aspecto}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="texto37suave">Aún nadie eligió aspectos.</p>
          )}
        </section>
      </div>

      {total37criticas === 0 ? (
        <div className="caja37panel">
          <p className="texto37suave">Todavía no hay críticas.</p>
        </div>
      ) : (
        <ul className="criticas37lista">
          {criticas37lista.map((cada37critica) => (
            <li key={cada37critica.id} className="caja37panel criticas37item">
              <div className="criticas37cabecera">
                <div>
                  <strong>{cada37critica.nombre}</strong>
                  {cada37critica.cuenta && <small> · con cuenta</small>}
                  <br />
                  <small className="texto37suave">{fecha37critica(cada37critica.fecha)}</small>
                </div>
                <Estrellas37fila valor37estrellas={cada37critica.estrellas} />
              </div>
              {cada37critica.aspectos?.length > 0 && (
                <p className="criticas37etiquetas">
                  {cada37critica.aspectos.map((cada37aspecto) => (
                    <span key={cada37aspecto}>{cada37aspecto}</span>
                  ))}
                </p>
              )}
              {cada37critica.comentario ? <p className="criticas37texto">{cada37critica.comentario}</p> : <p className="texto37suave">Sin comentario.</p>}
              <div className="criticas37pie">
                <Boton37borrar
                  accion37borrar={borrar37critica}
                  id37cosa={cada37critica.id}
                  etiqueta37boton={`Eliminar la crítica de ${cada37critica.nombre}`}
                  pregunta37texto={`¿Eliminar la crítica de ${cada37critica.nombre}? Esa persona no podrá volver a calificar.`}
                >
                  <Icono37svg nombre37icono="borrar" />
                </Boton37borrar>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
