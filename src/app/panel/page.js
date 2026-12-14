// resumen del panel: numeros calculados con los pedidos reales
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { resumen37visitas, todas37calificaciones } from "@/funciones/registro37sitio";
import { falta37redis } from "@/funciones/almacen37vivo";
import { precio37bs, fecha37texto, fecha37hoy, clase37estado, stock37bajo, color37tipo } from "@/funciones/formato37datos";

export const metadata = { title: "Resumen" };

// ingresos de los ultimos 6 meses (incluido el actual) sin contar cancelados
function ingresos37meses(lista37pedidos) {
  const [anio37hoy, mes37hoy] = fecha37hoy().split("-").map(Number);
  const meses37lista = [];
  for (let numero37mes = 5; numero37mes >= 0; numero37mes--) {
    const fecha37mes = new Date(Date.UTC(anio37hoy, mes37hoy - 1 - numero37mes, 1));
    const clave37mes = fecha37mes.toISOString().slice(0, 7); // "aaaa-mm"
    const total37mes = lista37pedidos
      .filter((cada37pedido) => cada37pedido.fecha.startsWith(clave37mes))
      .reduce((suma37total, cada37pedido) => suma37total + cada37pedido.total, 0);
    const nombre37mes = fecha37mes.toLocaleDateString("es-BO", { month: "short", timeZone: "UTC" }).replace(".", "");
    meses37lista.push({ clave: clave37mes, nombre: nombre37mes, total: total37mes });
  }
  return meses37lista;
}

export default async function pagina37resumen() {
  await pedir37admin();
  const todos37datos = leer37datos();
  const visitas37sitio = await resumen37visitas();
  const criticas37lista = await todas37calificaciones();
  const promedio37estrellas = criticas37lista.length ? criticas37lista.reduce((suma37total, cada37critica) => suma37total + cada37critica.estrellas, 0) / criticas37lista.length : 0;

  const pedidos37validos = todos37datos.pedidos.filter((cada37pedido) => cada37pedido.estado !== "Cancelado");
  const meses37ingresos = ingresos37meses(pedidos37validos);
  const mes37actual = meses37ingresos[5];
  const mes37anterior = meses37ingresos[4];
  const cambio37porcentaje = mes37anterior.total ? Math.round(((mes37actual.total - mes37anterior.total) / mes37anterior.total) * 100) : 0;
  const total37maximo = Math.max(...meses37ingresos.map((cada37mes) => cada37mes.total), 1);
  const ticket37promedio = pedidos37validos.length
    ? Math.round(pedidos37validos.reduce((suma37total, cada37pedido) => suma37total + cada37pedido.total, 0) / pedidos37validos.length)
    : 0;
  const pedidos37atender = todos37datos.pedidos.filter((cada37pedido) => cada37pedido.estado === "Pendiente" || cada37pedido.estado === "Pagado");
  const vinos37bajos = todos37datos.vinos.filter((cada37vino) => cada37vino.stock <= stock37bajo);
  const catas37proximas = todos37datos.catas
    .filter((cada37cata) => cada37cata.fecha >= fecha37hoy())
    .sort((cata37a, cata37b) => cata37a.fecha.localeCompare(cata37b.fecha))
    .slice(0, 3);

  // botellas vendidas por tipo (para el grafico circular)
  const botellas37tipo = {};
  for (const cada37pedido of pedidos37validos) {
    for (const cada37item of cada37pedido.items) {
      const tipo37vino = todos37datos.vinos.find((cada37vino) => cada37vino.id === cada37item.id37vino)?.tipo || "Otro";
      botellas37tipo[tipo37vino] = (botellas37tipo[tipo37vino] || 0) + cada37item.cantidad;
    }
  }
  const total37botellas = Object.values(botellas37tipo).reduce((suma37total, cada37numero) => suma37total + cada37numero, 0);
  let acumulado37porcentaje = 0;
  const tramos37circulo = Object.entries(botellas37tipo).map(([tipo37vino, cantidad37botellas]) => {
    const desde37porcentaje = acumulado37porcentaje;
    acumulado37porcentaje += (cantidad37botellas / total37botellas) * 100;
    return `${color37tipo[tipo37vino] || "#888"} ${desde37porcentaje}% ${acumulado37porcentaje}%`;
  });

  return (
    <>
      <h1 className="titulo37panel">Resumen</h1>

      {falta37redis && (
        <p className="aviso37redis" role="alert">
          Las visitas y críticas no se guardan para siempre. Conecta Upstash Redis en Vercel (Storage) y publica de nuevo.
        </p>
      )}

      <div className="rejilla37panel">
        <Dato37panel
          titulo37dato="Ingresos del mes"
          icono37dato="dinero"
          valor37dato={precio37bs(mes37actual.total)}
          detalle37dato={`${cambio37porcentaje >= 0 ? "▲" : "▼"} ${Math.abs(cambio37porcentaje)} % frente a ${mes37anterior.nombre} (mes en curso)`}
          clase37dato={cambio37porcentaje >= 0 ? "dato37sube" : "dato37baja"}
        />
        <Dato37panel titulo37dato="Pedidos por atender" icono37dato="recibo" valor37dato={pedidos37atender.length} detalle37dato="Pendientes y pagados" />
        <Dato37panel titulo37dato="Ticket promedio" icono37dato="bolsa" valor37dato={precio37bs(ticket37promedio)} detalle37dato="Sin contar cancelados" />
        <Dato37panel titulo37dato="Stock bajo" icono37dato="alerta" valor37dato={vinos37bajos.length} detalle37dato={`${stock37bajo} botellas o menos`} />
      </div>

      <div className="rejilla37panel">
        <Dato37panel titulo37dato="Visitantes" icono37dato="personas" valor37dato={visitas37sitio.unicos.toLocaleString("es-BO")} detalle37dato="Personas distintas" />
        <Dato37panel titulo37dato="Visitas" icono37dato="resumen" valor37dato={visitas37sitio.total.toLocaleString("es-BO")} detalle37dato={`${visitas37sitio.hoy} hoy`} />
        <Dato37panel
          titulo37dato="Calificación"
          icono37dato="estrella"
          valor37dato={criticas37lista.length ? `${promedio37estrellas.toFixed(1)} ★` : "—"}
          detalle37dato={criticas37lista.length ? `${criticas37lista.length} ${criticas37lista.length === 1 ? "crítica" : "críticas"}` : "Aún sin críticas"}
        />
        <Dato37panel titulo37dato="Críticas" icono37dato="mensaje" valor37dato={criticas37lista.filter((cada37critica) => cada37critica.comentario).length} detalle37dato={<Link href="/panel/criticas">Ver todas</Link>} />
      </div>

      <div className="rejilla37panel">
        <section className="caja37panel columna37ocho" aria-labelledby="titulo37ingresos">
          <div className="caja37cabecera">
            <h2 id="titulo37ingresos">Ingresos por mes</h2>
            <span className="texto37suave">Últimos 6 meses</span>
          </div>
          <div className="grafico37barras" role="img" aria-label={meses37ingresos.map((cada37mes) => `${cada37mes.nombre}: ${precio37bs(cada37mes.total)}`).join(", ")}>
            {meses37ingresos.map((cada37mes, numero37mes) => (
              <div key={cada37mes.clave} className={`grafico37columna ${numero37mes === 5 ? "grafico37actual" : ""}`}>
                <span className="grafico37valor">{(cada37mes.total / 1000).toFixed(1)}k</span>
                <div className="grafico37barra" style={{ height: `${Math.max(2, (cada37mes.total / total37maximo) * 80)}%` }} />
                <span className="grafico37mes">
                  {cada37mes.nombre}
                  {numero37mes === 5 && " (en curso)"}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="caja37panel columna37cuatro" aria-labelledby="titulo37tipos">
          <div className="caja37cabecera">
            <h2 id="titulo37tipos">Botellas por tipo</h2>
          </div>
          {total37botellas ? (
            <div className="circulo37caja">
              <div
                className="circulo37grafico"
                data-total37botellas={total37botellas}
                style={{ background: `conic-gradient(${tramos37circulo.join(",")})` }}
                role="img"
                aria-label={Object.entries(botellas37tipo).map(([tipo37vino, cantidad37botellas]) => `${tipo37vino}: ${cantidad37botellas}`).join(", ")}
              />
              <ul className="leyenda37lista">
                {Object.entries(botellas37tipo).map(([tipo37vino, cantidad37botellas]) => (
                  <li key={tipo37vino}>
                    <i style={{ background: color37tipo[tipo37vino] }} />
                    {tipo37vino} ({cantidad37botellas})
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="texto37suave">Sin ventas registradas.</p>
          )}
        </section>
      </div>

      <div className="rejilla37panel">
        <section className="caja37panel caja37tabla columna37seis" aria-labelledby="titulo37ultimos">
          <div className="caja37cabecera">
            <h2 id="titulo37ultimos">Últimos pedidos</h2>
            <Link href="/panel/pedidos">Ver todos</Link>
          </div>
          <div className="tabla37envoltura">
            <table className="tabla37panel">
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Cliente</th>
                  <th>Total</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {todos37datos.pedidos.slice(0, 5).map((cada37pedido) => (
                  <tr key={cada37pedido.id}>
                    <td>
                      #{cada37pedido.id}
                      <small>{fecha37texto(cada37pedido.fecha, { day: "numeric", month: "short" })}</small>
                    </td>
                    <td>{cada37pedido.cliente}</td>
                    <td>{precio37bs(cada37pedido.total)}</td>
                    <td>
                      <span className={`estado37etiqueta estado37${clase37estado(cada37pedido.estado)}`}>{cada37pedido.estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="caja37panel columna37tres" aria-labelledby="titulo37stock">
          <div className="caja37cabecera">
            <h2 id="titulo37stock">Stock bajo</h2>
            <Link href="/panel/vinos">Reponer</Link>
          </div>
          <ul className="lista37simple">
            {vinos37bajos.length ? (
              vinos37bajos.map((cada37vino) => (
                <li key={cada37vino.id}>
                  <span>{cada37vino.nombre}</span>
                  <span className={`estado37etiqueta ${cada37vino.stock === 0 ? "estado37error" : "estado37aviso"}`}>
                    {cada37vino.stock === 0 ? "Agotado" : `${cada37vino.stock} u.`}
                  </span>
                </li>
              ))
            ) : (
              <li className="texto37suave">Todo el inventario está bien.</li>
            )}
          </ul>
        </section>
        <section className="caja37panel columna37tres" aria-labelledby="titulo37catas">
          <div className="caja37cabecera">
            <h2 id="titulo37catas">Próximas catas</h2>
            <Link href="/panel/catas">Gestionar</Link>
          </div>
          <ul className="lista37simple">
            {catas37proximas.map((cada37cata) => (
              <li key={cada37cata.id}>
                <span>
                  {cada37cata.titulo}
                  <small>
                    {fecha37texto(cada37cata.fecha)}, {cada37cata.hora}
                  </small>
                </span>
                <span>
                  {cada37cata.inscritos}/{cada37cata.cupos}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="caja37panel columna37doce" aria-labelledby="titulo37mensajes">
          <div className="caja37cabecera">
            <h2 id="titulo37mensajes">Mensajes de contacto</h2>
            <span className="texto37suave">{todos37datos.mensajes.length} recibidos</span>
          </div>
          {todos37datos.mensajes.length ? (
            <ul className="lista37simple">
              {todos37datos.mensajes.slice(0, 5).map((cada37mensaje) => (
                <li key={cada37mensaje.id}>
                  <span>
                    <strong>{cada37mensaje.nombre}</strong>, {cada37mensaje.motivo}
                    <small>{cada37mensaje.mensaje}</small>
                  </span>
                  <a href={`mailto:${cada37mensaje.correo}`} className="texto37suave">
                    {cada37mensaje.correo}
                    <br />
                    {fecha37texto(cada37mensaje.fecha)}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="texto37suave">Aún no hay mensajes desde el formulario de contacto.</p>
          )}
        </section>
      </div>
    </>
  );
}

function Dato37panel({ titulo37dato, icono37dato, valor37dato, detalle37dato, clase37dato = "" }) {
  return (
    <div className="columna37tres">
      <article className="dato37panel">
        <div className="dato37titulo">
          {titulo37dato}
          <Icono37svg nombre37icono={icono37dato} />
        </div>
        <div className="dato37valor">{valor37dato}</div>
        <span className={`dato37detalle ${clase37dato}`}>{detalle37dato}</span>
      </article>
    </div>
  );
}
