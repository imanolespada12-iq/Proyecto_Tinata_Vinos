// lista de vinos del panel: buscar, añadir, editar y borrar
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Boton37borrar from "@/componentes/panel/boton37borrar";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { borrar37vino } from "@/acciones/acciones37panel";
import { precio37bs, precio37final, liston37vino, tipos37vino, stock37bajo } from "@/funciones/formato37datos";

export const metadata = { title: "Vinos y precios" };

const avisos37vinos = {
  creado: "Vino añadido.",
  actualizado: "Cambios guardados.",
  eliminado: "Vino eliminado.",
};

export default async function pagina37vinospanel({ searchParams }) {
  await pedir37admin();
  const parametros37url = await searchParams;
  const busqueda37texto = String(parametros37url.q || "").trim().toLowerCase();
  const tipo37filtro = parametros37url.tipo || "";

  const vinos37lista = leer37datos()
    .vinos.filter((cada37vino) => !tipo37filtro || cada37vino.tipo === tipo37filtro)
    .filter((cada37vino) => !busqueda37texto || `${cada37vino.nombre} ${cada37vino.region} ${cada37vino.uva}`.toLowerCase().includes(busqueda37texto));

  return (
    <>
      <h1 className="titulo37panel">Vinos y precios</h1>
      <Aviso37mensaje tipo37aviso="ok">{avisos37vinos[parametros37url.aviso]}</Aviso37mensaje>

      <form className="herramientas37panel" action="/panel/vinos">
        <label className="buscador37panel">
          <span className="oculto37lector">Buscar vino</span>
          <Icono37svg nombre37icono="buscar" />
          <input type="search" className="control37campo control37redondo" name="q" defaultValue={parametros37url.q || ""} placeholder="Nombre, región o uva" />
        </label>
        <label>
          <span className="oculto37lector">Tipo</span>
          <select className="control37campo control37redondo" name="tipo" defaultValue={tipo37filtro}>
            <option value="">Todos los tipos</option>
            {tipos37vino.map((cada37tipo) => (
              <option key={cada37tipo}>{cada37tipo}</option>
            ))}
          </select>
        </label>
        <button className="boton37base boton37linea boton37chico">Filtrar</button>
        <Link className="boton37base boton37primario herramientas37nuevo" href="/panel/vinos/nuevo">
          <Icono37svg nombre37icono="mas" />
          Añadir vino
        </Link>
      </form>

      <div className="caja37panel caja37tabla">
        <div className="tabla37envoltura">
          <table className="tabla37panel">
            <thead>
              <tr>
                <th>Vino</th>
                <th>Tipo</th>
                <th>Precio</th>
                <th>Oferta</th>
                <th>Listón</th>
                <th>Stock</th>
                <th>Tienda</th>
                <th className="tabla37derecha">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vinos37lista.length ? (
                vinos37lista.map((cada37vino) => (
                  <tr key={cada37vino.id}>
                    <td>
                      <div className="producto37celda">
                        <i style={{ background: cada37vino.color }} />
                        <div>
                          <strong>
                            {cada37vino.nombre}
                            {cada37vino.recomendado && <span className="estrella37panel" title="Recomendado"> ★</span>}
                          </strong>
                          <small>
                            {cada37vino.region}, {cada37vino.uva} {cada37vino.anio}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>{cada37vino.tipo}</td>
                    <td>
                      {precio37bs(precio37final(cada37vino))}
                      {cada37vino.oferta > 0 && <small>antes {precio37bs(cada37vino.precio)}</small>}
                    </td>
                    <td>{cada37vino.oferta > 0 ? `${cada37vino.oferta} %` : <span className="texto37suave">No</span>}</td>
                    <td>
                      <span className={`liston37mini liston37${liston37vino(cada37vino.precio)}`}>{liston37vino(cada37vino.precio)}</span>
                    </td>
                    <td>
                      <span
                        className={`estado37etiqueta ${
                          cada37vino.stock === 0 ? "estado37error" : cada37vino.stock <= stock37bajo ? "estado37aviso" : "estado37exito"
                        }`}
                      >
                        {cada37vino.stock} u.
                      </span>
                    </td>
                    <td>{cada37vino.activo ? "Visible" : <span className="texto37suave">Oculto</span>}</td>
                    <td>
                      <div className="acciones37fila">
                        <Link href={`/panel/vinos/${cada37vino.id}`} aria-label={`Editar ${cada37vino.nombre}`} title="Editar">
                          <Icono37svg nombre37icono="editar" />
                        </Link>
                        <Boton37borrar
                          accion37borrar={borrar37vino}
                          id37cosa={cada37vino.id}
                          etiqueta37boton={`Eliminar ${cada37vino.nombre}`}
                          pregunta37texto={`¿Eliminar "${cada37vino.nombre}" del catálogo? Si solo quieres dejar de venderlo, desmarca "Mostrar en la tienda".`}
                        >
                          <Icono37svg nombre37icono="borrar" />
                        </Boton37borrar>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8}>
                    <div className="vacio37caja">No hay vinos que coincidan. Prueba otra búsqueda o añade uno nuevo.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
