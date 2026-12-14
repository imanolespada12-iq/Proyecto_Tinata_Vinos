// pedidos: lista, filtro por estado y cambio de estado
import Icono37svg from "@/componentes/comunes/icono37svg";
import Selector37estado from "@/componentes/panel/selector37estado";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { precio37bs, fecha37texto, suma37botellas, texto37botellas, estados37pedido } from "@/funciones/formato37datos";

export const metadata = { title: "Pedidos" };

export default async function pagina37pedidos({ searchParams }) {
  await pedir37admin();
  const parametros37url = await searchParams;
  const estado37filtro = parametros37url.estado || "";
  const pedidos37todos = leer37datos().pedidos;
  const pedidos37lista = estado37filtro ? pedidos37todos.filter((cada37pedido) => cada37pedido.estado === estado37filtro) : pedidos37todos;

  function contar37estado(estado37buscado) {
    return pedidos37todos.filter((cada37pedido) => cada37pedido.estado === estado37buscado).length;
  }
  const total37vendido = pedidos37todos
    .filter((cada37pedido) => cada37pedido.estado !== "Cancelado")
    .reduce((suma37total, cada37pedido) => suma37total + cada37pedido.total, 0);

  return (
    <>
      <h1 className="titulo37panel">Pedidos</h1>
      <div className="rejilla37panel">
        <Cuadro37dato titulo37dato="Total vendido" icono37dato="dinero" valor37dato={precio37bs(total37vendido)} detalle37dato="Sin contar cancelados" />
        <Cuadro37dato titulo37dato="Pendientes" icono37dato="reloj" valor37dato={contar37estado("Pendiente")} detalle37dato="Esperan confirmación de pago" />
        <Cuadro37dato titulo37dato="En camino" icono37dato="camion" valor37dato={contar37estado("Enviado")} detalle37dato="Marcados como enviados" />
      </div>

      <form className="herramientas37panel" action="/panel/pedidos">
        <label>
          <span className="oculto37lector">Filtrar por estado</span>
          <select className="control37campo control37redondo" name="estado" defaultValue={estado37filtro}>
            <option value="">Todos los estados</option>
            {estados37pedido.map((cada37estado) => (
              <option key={cada37estado}>{cada37estado}</option>
            ))}
          </select>
        </label>
        <button className="boton37base boton37linea boton37chico">Filtrar</button>
      </form>

      <div className="caja37panel caja37tabla">
        <div className="tabla37envoltura">
          <table className="tabla37panel">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Detalle</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {pedidos37lista.length ? (
                pedidos37lista.map((cada37pedido) => (
                  <tr key={cada37pedido.id}>
                    <td>#{cada37pedido.id}</td>
                    <td>{fecha37texto(cada37pedido.fecha)}</td>
                    <td>{cada37pedido.cliente}</td>
                    <td>
                      <details className="detalle37pedido">
                        <summary>{texto37botellas(suma37botellas(cada37pedido.items))}</summary>
                        <ul>
                          {cada37pedido.items.map((cada37item) => (
                            <li key={cada37item.id37vino}>
                              {cada37item.cantidad} × {cada37item.nombre} <span>{precio37bs(cada37item.precio * cada37item.cantidad)}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </td>
                    <td>{precio37bs(cada37pedido.total)}</td>
                    <td>
                      <Selector37estado datos37pedido={cada37pedido} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>
                    <div className="vacio37caja">No hay pedidos con este estado.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="texto37suave nota37panel">Entregado y Cancelado son estados finales. Al cancelar, las botellas vuelven al stock.</p>
    </>
  );
}

function Cuadro37dato({ titulo37dato, icono37dato, valor37dato, detalle37dato }) {
  return (
    <div className="columna37cuatro">
      <article className="dato37panel">
        <div className="dato37titulo">
          {titulo37dato}
          <Icono37svg nombre37icono={icono37dato} />
        </div>
        <div className="dato37valor">{valor37dato}</div>
        <span className="dato37detalle">{detalle37dato}</span>
      </article>
    </div>
  );
}
