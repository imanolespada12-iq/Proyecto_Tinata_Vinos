"use client";
// menu lateral del panel de administracion
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icono37svg from "@/componentes/comunes/icono37svg";

const secciones37panel = [
  { ruta: "/panel", texto: "Resumen", icono: "resumen" },
  { ruta: "/panel/vinos", texto: "Vinos y precios", icono: "caja" },
  { ruta: "/panel/pedidos", texto: "Pedidos", icono: "recibo" },
  { ruta: "/panel/catas", texto: "Catas y horario", icono: "calendario" },
  { ruta: "/panel/usuarios", texto: "Usuarios", icono: "personas" },
  { ruta: "/panel/criticas", texto: "Críticas", icono: "estrella" },
];

export default function Menu37panel() {
  const ruta37actual = usePathname();

  function esta37activa(ruta37seccion) {
    if (ruta37seccion === "/panel") return ruta37actual === "/panel";
    return ruta37actual.startsWith(ruta37seccion);
  }

  return (
    <nav aria-label="Secciones del panel">
      <ul className="lateral37menu">
        {secciones37panel.map((cada37seccion) => (
          <li key={cada37seccion.ruta}>
            <Link href={cada37seccion.ruta} aria-current={esta37activa(cada37seccion.ruta) ? "page" : undefined}>
              <Icono37svg nombre37icono={cada37seccion.icono} />
              {cada37seccion.texto}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
