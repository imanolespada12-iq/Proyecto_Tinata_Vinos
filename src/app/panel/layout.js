// plantilla del panel de administracion
// solo entra quien inicio sesion con rol administrador
// (cada pagina y cada accion vuelve a revisarlo con pedir37admin)
import "../estilos/estilo37panel.css";
import Link from "next/link";
import Menu37panel from "@/componentes/panel/menu37panel";
import Boton37modo from "@/componentes/comunes/boton37modo";
import Icono37svg from "@/componentes/comunes/icono37svg";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { salir37cuenta } from "@/acciones/acciones37tienda";
import { primer37nombre } from "@/funciones/formato37datos";

export const metadata = {
  title: { default: "Panel", template: "%s | Panel Tinta" },
  robots: { index: false, follow: false },
};

export default async function plantilla37panel({ children }) {
  const admin37actual = await pedir37admin();

  return (
    <div className="panel37pagina">
      <aside className="lateral37panel" aria-label="Menú del panel">
        <Link className="marca37logo" href="/panel">
          tinta<span>.</span>
        </Link>
        <p className="lateral37rol">Panel de administración</p>
        <Menu37panel />
        <div className="lateral37pie">
          <div className="lateral37usuario">
            <span className="avatar37letra" aria-hidden="true">
              {admin37actual.nombre[0]}
            </span>
            <div>
              {admin37actual.nombre}
              <small>{admin37actual.correo}</small>
            </div>
          </div>
          <ul className="lateral37menu">
            <li>
              <Link href="/" target="_blank">
                <Icono37svg nombre37icono="tienda" />
                Ver la tienda
              </Link>
            </li>
          </ul>
        </div>
      </aside>

      <div className="panel37principal">
        <div className="barra37superior">
          <span className="texto37suave">Hola, {primer37nombre(admin37actual.nombre)}</span>
          <div className="barra37acciones">
            <Boton37modo />
            <form action={salir37cuenta}>
              <button className="boton37icono">
                <Icono37svg nombre37icono="salir" />
                <span className="ocultar37movil">Cerrar sesión</span>
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
