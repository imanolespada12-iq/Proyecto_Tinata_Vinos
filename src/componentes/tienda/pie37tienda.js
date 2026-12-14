// pie de pagina de la tienda
// los iconos de pagos, redes y descargas son solo de muestra (no llevan a ningun lado)
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";

const formas37pago = [
  { icono: "tarjeta", texto: "Tarjeta" },
  { icono: "qr", texto: "Pago QR" },
  { icono: "banco", texto: "Transferencia" },
  { icono: "billete", texto: "Efectivo" },
];

const redes37sociales = [
  { icono: "personas", texto: "Facebook" },
  { icono: "camara", texto: "Instagram" },
  { icono: "musica", texto: "TikTok" },
  { icono: "mensaje", texto: "WhatsApp" },
  { icono: "play", texto: "YouTube" },
];

export default function Pie37tienda({ visitantes37total = 0 }) {
  return (
    <footer className="pie37tienda">
      <div className="pie37ofertas">
        <div className="contenedor37ancho pie37ofertasfila">
          <Icono37svg nombre37icono="etiqueta" />
          <p>
            <strong>Ofertas de la semana:</strong> hasta 20 % de descuento en vinos seleccionados.
          </p>
          <Link className="enlace37flecha" href="/vinos?ofertas=si">
            Ver ofertas <Icono37svg nombre37icono="flecha-der" />
          </Link>
        </div>
      </div>

      <div className="contenedor37ancho pie37columnas">
        <div className="pie37marca">
          <Link className="marca37logo" href="/">
            tinta<span>.</span>
          </Link>
          <p className="pie37lema">Tienda de vinos en Sucre, Bolivia.</p>
          <p className="pie37titulo">Descarga en</p>
          <div className="pie37descargas">
            <span className="pie37insignia" title="Muy pronto">
              <Icono37svg nombre37icono="movil" />
              <span>
                <small>Disponible en</small>App Store
              </span>
            </span>
            <span className="pie37insignia" title="Muy pronto">
              <Icono37svg nombre37icono="play" />
              <span>
                <small>Disponible en</small>Google Play
              </span>
            </span>
          </div>
        </div>

        <div>
          <p className="pie37titulo">Tienda</p>
          <ul className="pie37lista">
            <li><Link href="/vinos">Todos los vinos</Link></li>
            <li><Link href="/vinos?ofertas=si">Ofertas de hoy</Link></li>
            <li><Link href="/vinos?recomendados=si">Recomendados</Link></li>
            <li><Link href="/catas">Catas y eventos</Link></li>
            <li><Link href="/cuenta">Mi cuenta</Link></li>
          </ul>
        </div>

        <div>
          <p className="pie37titulo">Ayuda</p>
          <ul className="pie37lista">
            <li><Link href="/contacto#preguntas">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto#preguntas">Envíos y entregas</Link></li>
            <li><Link href="/contacto#preguntas">Cambios y devoluciones</Link></li>
            <li><Link href="/contacto#preguntas">Cómo comprar</Link></li>
          </ul>
        </div>

        <div>
          <p className="pie37titulo">Atención al cliente</p>
          <ul className="pie37lista pie37contacto">
            <li><Icono37svg nombre37icono="telefono" /> (4) 645 3737</li>
            <li><Icono37svg nombre37icono="mensaje" /> WhatsApp 700 37 370</li>
            <li><Icono37svg nombre37icono="correo" /> hola@tinta.bo</li>
            <li><Icono37svg nombre37icono="reloj" /> Martes a domingo desde las 10:00</li>
          </ul>
        </div>
      </div>

      <div className="contenedor37ancho pie37iconos">
        <div>
          <p className="pie37titulo">Pagos aceptados</p>
          <ul className="pie37redondos">
            {formas37pago.map((cada37pago) => (
              <li key={cada37pago.texto} title={cada37pago.texto}>
                <span className="pie37circulo">
                  <Icono37svg nombre37icono={cada37pago.icono} />
                </span>
                <small>{cada37pago.texto}</small>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="pie37titulo">Síguenos</p>
          <ul className="pie37redondos">
            {redes37sociales.map((cada37red) => (
              <li key={cada37red.texto} title={cada37red.texto}>
                <span className="pie37circulo">
                  <Icono37svg nombre37icono={cada37red.icono} />
                </span>
                <span className="oculto37lector">{cada37red.texto}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="pie37seguro">
          <Icono37svg nombre37icono="escudo" />
          <p>
            Compra segura
            <small>Tus datos viajan protegidos</small>
          </p>
        </div>
      </div>

      <div className="contenedor37ancho pie37legal">
        <p>
          © 2026 Tinta Vinos, Sucre, Bolivia.
          <span className="pie37visitas"> · Visitantes: {visitantes37total.toLocaleString("es-BO")}</span>
        </p>
        <ul>
          <li>Términos y condiciones</li>
          <li>Política de privacidad</li>
          <li>Libro de reclamaciones</li>
        </ul>
        <p>Venta solo a mayores de 18 años. Beber con moderación.</p>
      </div>
    </footer>
  );
}
