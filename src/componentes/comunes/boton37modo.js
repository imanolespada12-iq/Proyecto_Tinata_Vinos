"use client";
// boton luna / sol: cambia entre modo tinta (oscuro) y modo blanca (claro)
import Icono37svg from "./icono37svg";
import { usar37modo } from "./proveedor37modo";

export default function Boton37modo() {
  const { modo37actual, cambiar37modo } = usar37modo();
  const es37oscuro = modo37actual === "tinta";

  return (
    <button
      type="button"
      className="boton37icono"
      aria-pressed={es37oscuro}
      aria-label={es37oscuro ? "Cambiar a modo blanca (claro)" : "Cambiar a modo tinta (oscuro)"}
      onClick={() => cambiar37modo(es37oscuro ? "blanca" : "tinta")}
    >
      <Icono37svg nombre37icono={es37oscuro ? "sol" : "luna"} />
      <span className="ocultar37movil">{es37oscuro ? "Blanca" : "Tinta"}</span>
    </button>
  );
}
