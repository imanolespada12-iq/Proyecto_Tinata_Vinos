// contacto: datos completos de la tienda, formulario, mapa y preguntas frecuentes
import Link from "next/link";
import Form37contacto from "@/componentes/tienda/form37contacto";
import Icono37svg from "@/componentes/comunes/icono37svg";

export const metadata = { title: "Contacto" };

const preguntas37frecuentes = [
  {
    pregunta: "¿Hacen envíos a todo el país?",
    respuesta: "Sí. En Sucre entregamos el mismo día si compras antes de las 15:00. A La Paz, Cochabamba y Santa Cruz llega en 2 a 3 días hábiles, y al resto del país en 3 a 5 días.",
  },
  {
    pregunta: "¿Cuánto cuesta el envío?",
    respuesta: "En Sucre es gratis desde Bs 400. Para otras ciudades el costo depende del peso y se muestra antes de pagar.",
  },
  {
    pregunta: "¿Cómo puedo pagar?",
    respuesta: "Con tarjeta de débito o crédito, pago QR, transferencia bancaria o en efectivo al recibir (solo en Sucre).",
  },
  {
    pregunta: "¿Puedo cambiar una botella?",
    respuesta: "Si la botella llega rota o con el corcho dañado, la cambiamos sin costo. Avísanos dentro de las 48 horas con una foto.",
  },
  {
    pregunta: "¿Arman cajas de regalo para empresas?",
    respuesta: "Sí. Armamos cajas con tarjeta personalizada desde 10 unidades. Escríbenos con el motivo «Regalo corporativo».",
  },
  {
    pregunta: "¿Por qué piden confirmar la edad?",
    respuesta: "La venta de bebidas alcohólicas está permitida solo a mayores de 18 años. En la entrega podemos pedir tu carnet.",
  },
];

export default function pagina37contacto() {
  return (
    <>
      <section className="cabecera37pagina">
        <div className="contenedor37ancho">
          <ol className="migas37ruta" aria-label="Ruta de navegación">
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-current="page">Contacto</li>
          </ol>
          <h1>Contacto</h1>
          <p className="texto37suave">Pedidos especiales, regalos para empresas, catas privadas o dudas sobre un vino.</p>
        </div>
      </section>

      <section className="contenedor37ancho contacto37columnas">
        <Form37contacto />

        <aside className="contacto37datos" id="atencion">
          <div className="contacto37bloque">
            <Icono37svg nombre37icono="lugar" />
            <div>
              <h3>Tienda y sala de catas</h3>
              <p>
                Calle Bolívar 137, casi esquina Plaza 25 de Mayo
                <br />
                Sucre, Chuquisaca, Bolivia
              </p>
            </div>
          </div>
          <div className="contacto37bloque">
            <Icono37svg nombre37icono="telefono" />
            <div>
              <h3>Teléfonos</h3>
              <p>
                Tienda: (4) 645 3737
                <br />
                WhatsApp: <a href="https://wa.me/59170037370">+591 700 37 370</a>
              </p>
            </div>
          </div>
          <div className="contacto37bloque">
            <Icono37svg nombre37icono="correo" />
            <div>
              <h3>Correos</h3>
              <p>
                Pedidos: <a href="mailto:hola@tinta.bo">hola@tinta.bo</a>
                <br />
                Catas y eventos: <a href="mailto:catas@tinta.bo">catas@tinta.bo</a>
                <br />
                Empresas: <a href="mailto:empresas@tinta.bo">empresas@tinta.bo</a>
              </p>
            </div>
          </div>
          <div className="contacto37bloque">
            <Icono37svg nombre37icono="reloj" />
            <div>
              <h3>Atención</h3>
              <p>
                Martes a jueves de 10:00 a 20:00
                <br />
                Viernes de 10:00 a 22:00, sábado de 11:00 a 22:00
                <br />
                Domingo de 11:00 a 16:00. Lunes cerrado.
              </p>
              <Link className="enlace37flecha" href="/catas">
                Ver el horario de hoy
              </Link>
            </div>
          </div>
          <div className="contacto37bloque">
            <Icono37svg nombre37icono="camion" />
            <div>
              <h3>Envíos</h3>
              <p>Mismo día en Sucre y de 2 a 5 días al resto de Bolivia. Gratis en Sucre desde Bs 400.</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="contenedor37ancho contacto37mapa" aria-label="Mapa de ubicación">
        <iframe
          title="Mapa de la tienda Tinta en Sucre"
          src="https://www.google.com/maps?q=Plaza+25+de+Mayo,+Sucre,+Bolivia&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="contenedor37ancho preguntas37seccion" id="preguntas" aria-labelledby="titulo37preguntas">
        <h2 id="titulo37preguntas">Preguntas frecuentes</h2>
        <div className="preguntas37lista">
          {preguntas37frecuentes.map((cada37pregunta) => (
            <details key={cada37pregunta.pregunta} className="pregunta37item">
              <summary>
                {cada37pregunta.pregunta}
                <Icono37svg nombre37icono="flecha-abajo" />
              </summary>
              <p>{cada37pregunta.respuesta}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
