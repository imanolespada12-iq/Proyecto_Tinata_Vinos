// barra delgada que ven los administradores mientras recorren la tienda
import Link from "next/link";
import { salir37admin } from "@/acciones/acciones37admin";

export default function Barra37admin({ nombre37admin }) {
  return (
    <div className="barra37admin" role="region" aria-label="Modo administrador">
      <div className="contenedor37ancho barra37adminfila">
        <span>
          <strong>Modo administrador</strong>
          <span className="ocultar37movil"> · {nombre37admin}</span>
        </span>
        <span className="barra37adminacciones">
          <Link href="/panel">Ir al panel</Link>
          <form action={salir37admin}>
            <button type="submit">Salir</button>
          </form>
        </span>
      </div>
    </div>
  );
}
