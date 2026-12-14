// catas: a un lado la linea de cajas de vino, al otro el horario de la tienda
// en el horario, un liston marca el dia de hoy segun la fecha actual
import Link from "next/link";
import Linea37catas from "@/componentes/tienda/linea37catas";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { leer37datos } from "@/funciones/base37datos";
import { usuario37actual } from "@/funciones/manejo37sesion";
import { fecha37hoy, fecha37texto, dia37semana, hora37ahora } from "@/funciones/formato37datos";

export const metadata = { title: "Catas" };

const resultados37reserva = {
  ok: ["ok", "Listo, reservaste tu lugar. Te avisamos un día antes."],
  repetida: ["error", "Ya tenías un lugar en esa cata."],
  llena: ["error", "Esa cata se llenó antes de completar tu reserva."],
  "no-existe": ["error", "Esa cata ya no está disponible."],
};

export default async function pagina37catas({ searchParams }) {
  const parametros37url = await searchParams;
  const todos37datos = leer37datos();
  const persona37actual = await usuario37actual();
  const hoy37fecha = fecha37hoy();

  // catas que todavia no pasaron, de la mas cercana a la mas lejana
  const catas37proximas = todos37datos.catas
    .filter((cada37cata) => cada37cata.fecha >= hoy37fecha)
    .sort((cata37a, cata37b) => cata37a.fecha.localeCompare(cata37b.fecha))
    .map((cada37cata) => ({
      ...cada37cata,
      cuando: dias37faltan(hoy37fecha, cada37cata.fecha),
      reservada: todos37datos.reservas.some((cada37reserva) => cada37reserva.id37cata === cada37cata.id && cada37reserva.id37usuario === persona37actual?.id),
    }));

  const [tipo37aviso, texto37aviso] = resultados37reserva[parametros37url.reserva] || [];
  const cata37inicial = Number(parametros37url.cata) || catas37proximas[0]?.id || null;

  // horario: dia de hoy y si la tienda esta abierta ahora
  const numero37hoy = dia37semana();
  const horario37hoy = todos37datos.horarios[numero37hoy];
  const estado37tienda = estado37ahora(horario37hoy, hora37ahora());

  return (
    <>
      <section className="cabecera37pagina">
        <div className="contenedor37ancho">
          <ol className="migas37ruta" aria-label="Ruta de navegación">
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-current="page">Catas</li>
          </ol>
          <h1>Catas</h1>
          <p className="texto37suave">Ordenadas de la más cercana a la más lejana.</p>
        </div>
      </section>

      <section className="contenedor37ancho catas37columnas">
        <div>
          <Aviso37mensaje tipo37aviso={tipo37aviso}>{texto37aviso}</Aviso37mensaje>
          {catas37proximas.length ? (
            <Linea37catas lista37catas={catas37proximas} cata37inicial={cata37inicial} />
          ) : (
            <div className="vacio37caja">Pronto anunciaremos nuevas catas.</div>
          )}
        </div>

        <aside className="horario37caja" aria-labelledby="titulo37horario">
          <h2 id="titulo37horario">Horario de la tienda</h2>
          <p className="horario37hoy">Hoy es {fecha37texto(hoy37fecha, { weekday: "long", day: "numeric", month: "long" })}</p>
          <p className={`estado37etiqueta ${estado37tienda.abierta ? "estado37exito" : "estado37error"}`}>{estado37tienda.texto}</p>

          <table className="horario37tabla">
            <tbody>
              {todos37datos.horarios.map((cada37dia, numero37dia) => (
                <tr key={cada37dia.dia} className={numero37dia === numero37hoy ? "horario37marcado" : ""}>
                  <td>
                    {numero37dia === numero37hoy && <span className="liston37hoy">hoy</span>}
                    {cada37dia.dia}
                  </td>
                  <td>{cada37dia.cerrado ? "Cerrado" : `${cada37dia.abre} a ${cada37dia.cierra}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="texto37suave horario37lugar">
            <Icono37svg nombre37icono="lugar" /> Calle Bolívar 137, Sucre
          </p>
        </aside>
      </section>
    </>
  );
}

// "hoy", "mañana" o "en 5 días"
function dias37faltan(fecha37desde, fecha37hasta) {
  const dias37numero = Math.round((new Date(fecha37hasta + "T12:00:00Z") - new Date(fecha37desde + "T12:00:00Z")) / 86400000);
  if (dias37numero === 0) return "hoy";
  if (dias37numero === 1) return "mañana";
  return `en ${dias37numero} días`;
}

// texto para saber si la tienda esta abierta en este momento
function estado37ahora(horario37dia, hora37actual) {
  if (horario37dia.cerrado) return { abierta: false, texto: "Hoy no abrimos" };
  if (hora37actual < horario37dia.abre) return { abierta: false, texto: `Cerrado ahora, abrimos a las ${horario37dia.abre}` };
  if (hora37actual < horario37dia.cierra) return { abierta: true, texto: `Abierto ahora, hasta las ${horario37dia.cierra}` };
  return { abierta: false, texto: "Ya cerramos por hoy" };
}
