// pagina de inicio: 5 divisiones
// 1 portada con la caja de los mas vendidos
// 2 seleccion de la casa
// 3 tipos de vino que cambian cada 5 segundos
// 4 ofertas y catas
// 5 recomendaciones
import Link from "next/link";
import Portada37inicio from "@/componentes/tienda/portada37inicio";
import Tarjeta37vino from "@/componentes/tienda/tarjeta37vino";
import Tipos37vino from "@/componentes/tienda/tipos37vino";
import Recomendador37vinos from "@/componentes/tienda/recomendador37vinos";
import { Oferta37tarjeta, Cata37tarjeta } from "@/componentes/tienda/evento37tarjeta";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { leer37datos } from "@/funciones/base37datos";
import { fecha37hoy, es37tinto, ventas37vino } from "@/funciones/formato37datos";

export default function pagina37inicio() {
  const todos37datos = leer37datos();
  const ventas37cuenta = ventas37vino(todos37datos.pedidos);

  // vinos a la venta, ordenados del mas vendido al menos vendido
  const vinos37activos = todos37datos.vinos
    .filter((cada37vino) => cada37vino.activo)
    .map((cada37vino) => ({ ...cada37vino, vendidas: ventas37cuenta[cada37vino.id] || 0 }))
    .sort((vino37a, vino37b) => vino37b.vendidas - vino37a.vendidas);

  const tintos37populares = vinos37activos.filter(es37tinto).slice(0, 6);
  const claros37populares = vinos37activos.filter((cada37vino) => !es37tinto(cada37vino)).slice(0, 6);

  const ofertas37hoy = vinos37activos
    .filter((cada37vino) => cada37vino.oferta > 0 && cada37vino.stock > 0)
    .sort((vino37a, vino37b) => vino37b.oferta - vino37a.oferta)
    .slice(0, 3);

  const catas37proximas = todos37datos.catas
    .filter((cada37cata) => cada37cata.fecha >= fecha37hoy())
    .sort((cata37a, cata37b) => cata37a.fecha.localeCompare(cata37b.fecha))
    .slice(0, 3);

  const lista37momentos = armar37momentos(vinos37activos.filter((cada37vino) => cada37vino.stock > 0));

  return (
    <>
      {/* division 1 */}
      <Portada37inicio tintos37populares={tintos37populares} claros37populares={claros37populares} />

      {/* division 2: se muestran los de la familia del modo activo */}
      <section className="seccion37inicio" aria-labelledby="titulo37seleccion">
        <div className="contenedor37ancho">
          <div className="encabezado37seccion">
            <div>
              <p className="antes37titulo">
                <span className="solo37tinta">Tintos</span>
                <span className="solo37blanca">Claros</span>
              </p>
              <h2 id="titulo37seleccion">Los más vendidos.</h2>
            </div>
            <p>Los vinos que más se compran.</p>
          </div>
          <div className="rejilla37vinos rejilla37cuatro solo37tinta">
            {tintos37populares.slice(0, 4).map((cada37vino) => (
              <Tarjeta37vino key={cada37vino.id} datos37vino={cada37vino} />
            ))}
          </div>
          <div className="rejilla37vinos rejilla37cuatro solo37blanca">
            {claros37populares.slice(0, 4).map((cada37vino) => (
              <Tarjeta37vino key={cada37vino.id} datos37vino={cada37vino} />
            ))}
          </div>
          <div className="centro37boton">
            <Link className="boton37base boton37linea" href="/vinos">
              Ver todo el catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* division 3 */}
      <Tipos37vino />

      {/* division 4 */}
      <section className="seccion37inicio seccion37tarjeta" aria-labelledby="titulo37ofertas">
        <div className="contenedor37ancho">
          <div className="encabezado37seccion">
            <div>
              <p className="antes37titulo">Esta semana</p>
              <h2 id="titulo37ofertas">Ofertas y catas.</h2>
            </div>
            <p>Descuentos por pocos días y catas con cupos limitados. Para reservar necesitas cuenta.</p>
          </div>
          <div className="dos37columnas">
            <div>
              <h3 className="titulo37bloque">
                <Icono37svg nombre37icono="etiqueta" /> Ofertas de hoy
              </h3>
              {ofertas37hoy.length ? (
                <div className="lista37eventos">
                  {ofertas37hoy.map((cada37vino) => (
                    <Oferta37tarjeta key={cada37vino.id} datos37vino={cada37vino} />
                  ))}
                </div>
              ) : (
                <div className="vacio37caja">Hoy no hay ofertas. Vuelve mañana.</div>
              )}
              <Link className="enlace37flecha enlace37abajo" href="/vinos?ofertas=si">
                Ver todas las ofertas <Icono37svg nombre37icono="flecha-der" />
              </Link>
            </div>
            <div>
              <h3 className="titulo37bloque">
                <Icono37svg nombre37icono="calendario" /> Próximas catas
              </h3>
              {catas37proximas.length ? (
                <div className="lista37eventos">
                  {catas37proximas.map((cada37cata) => (
                    <Cata37tarjeta key={cada37cata.id} datos37cata={cada37cata} />
                  ))}
                </div>
              ) : (
                <div className="vacio37caja">Pronto anunciaremos nuevas catas.</div>
              )}
              <Link className="enlace37flecha enlace37abajo" href="/catas">
                Ver la agenda completa <Icono37svg nombre37icono="flecha-der" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* division 5 */}
      <section className="seccion37inicio reco37seccion" aria-labelledby="titulo37reco">
        <div className="contenedor37ancho">
          <div className="encabezado37seccion">
            <div>
              <p className="antes37titulo">Te ayudamos a elegir</p>
              <h2 id="titulo37reco">¿Qué vino llevo?</h2>
            </div>
            <p>Elige la ocasión y te mostramos un vino.</p>
          </div>
          <Recomendador37vinos lista37momentos={lista37momentos} />
        </div>
      </section>
    </>
  );
}

// arma las recomendaciones: para cada momento elige el mejor vino disponible
// primero los marcados como recomendados, despues los mas vendidos
function armar37momentos(vinos37disponibles) {
  function elegir37vino(condicion37vino) {
    const vinos37posibles = vinos37disponibles.filter(condicion37vino);
    return vinos37posibles.find((cada37vino) => cada37vino.recomendado) || vinos37posibles[0] || null;
  }

  const vino37regalo = [...vinos37disponibles].sort((vino37a, vino37b) => vino37b.precio - vino37a.precio)[0] || null;

  const lista37momentos = [
    {
      titulo: "Una cena con carne",
      icono: "cubiertos",
      razon: "Tiene cuerpo y taninos firmes, va bien con carne a la parrilla.",
      vino: elegir37vino((cada37vino) => cada37vino.tipo === "Tinto" && cada37vino.sensacion === "profundo"),
    },
    {
      titulo: "Pescados y mariscos",
      icono: "copa",
      razon: "Es fresco y ácido, va bien con pescado y mariscos.",
      vino: elegir37vino((cada37vino) => cada37vino.tipo === "Blanco"),
    },
    {
      titulo: "Una tarde con amigos",
      icono: "personas",
      razon: "Es ligero, se toma bien frío y le gusta a casi todos.",
      vino: elegir37vino((cada37vino) => cada37vino.tipo === "Rosado"),
    },
    {
      titulo: "Algo que celebrar",
      icono: "estrella",
      razon: "Para brindar.",
      vino: elegir37vino((cada37vino) => cada37vino.tipo === "Espumante"),
    },
    {
      titulo: "Un regalo especial",
      icono: "regalo",
      razon: "Es la botella de mayor precio de la tienda.",
      vino: vino37regalo,
    },
  ];

  // si un momento no tiene vino disponible, no se muestra
  return lista37momentos.filter((cada37momento) => cada37momento.vino);
}
