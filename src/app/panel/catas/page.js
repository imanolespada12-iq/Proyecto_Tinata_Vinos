// catas y horario: lista de catas (crear, editar, borrar) y horario de atencion
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Boton37borrar from "@/componentes/panel/boton37borrar";
import Form37horario from "@/componentes/panel/form37horario";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { borrar37cata } from "@/acciones/acciones37panel";
import { precio37bs, fecha37texto, fecha37hoy } from "@/funciones/formato37datos";

export const metadata = { title: "Catas y horario" };

const avisos37catas = {
  creada: "Cata agregada.",
  actualizada: "Cambios guardados.",
  eliminada: "Cata eliminada junto con sus reservas.",
};

export default async function pagina37cataspanel({ searchParams }) {
  await pedir37admin();
  const parametros37url = await searchParams;
  const todos37datos = leer37datos();
  const hoy37fecha = fecha37hoy();
  const catas37ordenadas = [...todos37datos.catas].sort((cata37a, cata37b) => cata37a.fecha.localeCompare(cata37b.fecha));

  return (
    <>
      <h1 className="titulo37panel">Catas y horario</h1>
      <Aviso37mensaje tipo37aviso="ok">{avisos37catas[parametros37url.aviso]}</Aviso37mensaje>

      <div className="rejilla37panel">
        <section className="caja37panel caja37tabla columna37siete" aria-labelledby="titulo37listacatas">
          <div className="caja37cabecera">
            <h2 id="titulo37listacatas">Catas</h2>
            <Link className="boton37base boton37primario boton37chico" href="/panel/catas/nueva">
              <Icono37svg nombre37icono="mas" />
              Añadir cata
            </Link>
          </div>
          <div className="tabla37envoltura">
            <table className="tabla37panel">
              <thead>
                <tr>
                  <th>Cata</th>
                  <th>Fecha</th>
                  <th>Cupos</th>
                  <th>Precio</th>
                  <th className="tabla37derecha">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {catas37ordenadas.length ? (
                  catas37ordenadas.map((cada37cata) => (
                    <tr key={cada37cata.id} className={cada37cata.fecha < hoy37fecha ? "fila37pasada" : ""}>
                      <td>
                        <strong>{cada37cata.titulo}</strong>
                        <small>
                          {cada37cata.tipo}, {cada37cata.lugar}
                          {cada37cata.fecha < hoy37fecha && ". Ya pasó"}
                        </small>
                      </td>
                      <td>
                        {fecha37texto(cada37cata.fecha)}
                        <small>{cada37cata.hora}</small>
                      </td>
                      <td>
                        {cada37cata.inscritos} / {cada37cata.cupos}
                      </td>
                      <td>{cada37cata.precio ? precio37bs(cada37cata.precio) : "Gratis"}</td>
                      <td>
                        <div className="acciones37fila">
                          <Link href={`/panel/catas/${cada37cata.id}`} aria-label={`Editar ${cada37cata.titulo}`} title="Editar">
                            <Icono37svg nombre37icono="editar" />
                          </Link>
                          <Boton37borrar
                            accion37borrar={borrar37cata}
                            id37cosa={cada37cata.id}
                            etiqueta37boton={`Eliminar ${cada37cata.titulo}`}
                            pregunta37texto={`¿Eliminar "${cada37cata.titulo}"? Se perderán sus ${cada37cata.inscritos} reservas.`}
                          >
                            <Icono37svg nombre37icono="borrar" />
                          </Boton37borrar>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5}>
                      <div className="vacio37caja">Aún no hay catas. Crea la primera con «Añadir cata».</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="caja37panel columna37cinco" aria-labelledby="titulo37horariopanel">
          <div className="caja37cabecera">
            <h2 id="titulo37horariopanel">Horario de atención</h2>
          </div>
          <Form37horario lista37horarios={todos37datos.horarios} />
        </section>
      </div>
    </>
  );
}
