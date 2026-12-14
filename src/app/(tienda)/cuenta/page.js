// mi cuenta: sin sesion muestra el ingreso; con sesion muestra pedidos y reservas
import Link from "next/link";
import Form37cuenta from "@/componentes/tienda/form37cuenta";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { leer37datos } from "@/funciones/base37datos";
import { usuario37actual } from "@/funciones/manejo37sesion";
import { salir37cuenta } from "@/acciones/acciones37tienda";
import { precio37bs, fecha37texto, primer37nombre, suma37botellas, texto37botellas, clase37estado } from "@/funciones/formato37datos";

export const metadata = { title: "Mi cuenta" };

const motivos37ingreso = {
  compra: "Ingresa para terminar tu compra. Tu selección se mantiene.",
  reserva: "Ingresa para reservar tu lugar en la cata.",
};

export default async function pagina37cuenta({ searchParams }) {
  const parametros37url = await searchParams;
  const modo37form = parametros37url.modo || "ingresar";
  const persona37actual = await usuario37actual();

  // sin sesion: formulario de ingreso
  if (!persona37actual) {
    return (
      <div className="acceso37cuenta">
        <div className="acceso37arte">
          <div className="liquido37forma liquido37uno" aria-hidden="true" />
          <h2>Tu cuenta</h2>
          <ul>
            <li>
              <Icono37svg nombre37icono="bolsa" /> Sigue el estado de tus pedidos
            </li>
            <li>
              <Icono37svg nombre37icono="calendario" /> Reserva lugares en catas y talleres
            </li>
            <li>
              <Icono37svg nombre37icono="candado" /> Compra más rápido con tus datos guardados
            </li>
          </ul>
          <Link className="enlace37flecha" href="/">
            <Icono37svg nombre37icono="flecha-izq" /> Volver a la tienda
          </Link>
        </div>
        <div className="acceso37form">
          <Aviso37mensaje tipo37aviso="info">{motivos37ingreso[parametros37url.motivo]}</Aviso37mensaje>
          <Form37cuenta
            key={modo37form}
            modo37form={modo37form}
            volver37ruta={parametros37url.volver || ""}
          />
        </div>
      </div>
    );
  }

  // con sesion: pedidos y reservas de la persona
  const todos37datos = leer37datos();
  const mis37pedidos = todos37datos.pedidos.filter((cada37pedido) => cada37pedido.id37usuario === persona37actual.id);
  const mis37reservas = todos37datos.reservas
    .filter((cada37reserva) => cada37reserva.id37usuario === persona37actual.id)
    .map((cada37reserva) => todos37datos.catas.find((cada37cata) => cada37cata.id === cada37reserva.id37cata))
    .filter(Boolean);

  return (
    <>
      <section className="cabecera37pagina">
        <div className="contenedor37ancho">
          <ol className="migas37ruta" aria-label="Ruta de navegación">
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-current="page">Mi cuenta</li>
          </ol>
          <h1>Hola, {primer37nombre(persona37actual.nombre)}</h1>
          <p className="texto37suave">
            {persona37actual.correo}
          </p>
        </div>
      </section>

      <section className="contenedor37ancho cuenta37columnas">
        <div className="cuenta37avisos">
          {parametros37url.pedido && <Aviso37mensaje tipo37aviso="ok">Pedido #{parametros37url.pedido} registrado. Te escribiremos para coordinar el pago y la entrega.</Aviso37mensaje>}
        </div>

        <div>
          <h2>Mis pedidos</h2>
          {mis37pedidos.length ? (
            <ul className="lista37simple">
              {mis37pedidos.map((cada37pedido) => (
                <li key={cada37pedido.id}>
                  <span>
                    Pedido #{cada37pedido.id}
                    <small>
                      {fecha37texto(cada37pedido.fecha)}, {texto37botellas(suma37botellas(cada37pedido.items))}, {precio37bs(cada37pedido.total)}
                    </small>
                  </span>
                  <span className={`estado37etiqueta estado37${clase37estado(cada37pedido.estado)}`}>{cada37pedido.estado}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="vacio37caja">
              Aún no tienes pedidos.
              <br />
              <Link className="boton37base boton37linea boton37chico" href="/vinos">
                Ver vinos
              </Link>
            </div>
          )}
        </div>

        <div>
          <h2>Mis reservas</h2>
          {mis37reservas.length ? (
            <ul className="lista37simple">
              {mis37reservas.map((cada37cata) => (
                <li key={cada37cata.id}>
                  <span>
                    {cada37cata.titulo}
                    <small>
                      {fecha37texto(cada37cata.fecha)}, {cada37cata.hora}
                    </small>
                  </span>
                  <span className="texto37suave">{cada37cata.lugar}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="vacio37caja">
              No tienes catas reservadas.
              <br />
              <Link className="boton37base boton37linea boton37chico" href="/catas">
                Ver catas
              </Link>
            </div>
          )}
          <form action={salir37cuenta}>
            <button className="boton37base boton37linea cuenta37salir">
              <Icono37svg nombre37icono="salir" /> Cerrar sesión
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
