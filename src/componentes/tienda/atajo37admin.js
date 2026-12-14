"use client";
// acceso oculto al modo administrador
// Ctrl+S (o Cmd+S en Mac) abre una ventana de ingreso para administradores
// si ya hay una sesion de administrador activa, el atajo lleva directo al panel
// en el celular se entra con la direccion /admin (no hay boton ni enlace visible en la tienda)
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Form37admin from "./form37admin";

export default function Atajo37admin({ ya37admin }) {
  const enrutador37 = useRouter();
  const [esta37abierto, poner37abierto] = useState(false);
  const campo37correo = useRef(null);

  useEffect(() => {
    function al37teclear(evento37) {
      const es37atajo = (evento37.ctrlKey || evento37.metaKey) && !evento37.shiftKey && !evento37.altKey && evento37.key.toLowerCase() === "s";
      if (es37atajo) {
        evento37.preventDefault(); // evita que el navegador intente guardar la pagina
        if (ya37admin) enrutador37.push("/panel");
        else poner37abierto((abierto37antes) => !abierto37antes);
      } else if (evento37.key === "Escape") {
        poner37abierto(false);
      }
    }
    window.addEventListener("keydown", al37teclear);
    return () => window.removeEventListener("keydown", al37teclear);
  }, [ya37admin, enrutador37]);

  useEffect(() => {
    if (esta37abierto) campo37correo.current?.focus();
  }, [esta37abierto]);

  if (!esta37abierto) return null;

  return (
    <div className="admin37fondo" onMouseDown={(evento37) => evento37.target === evento37.currentTarget && poner37abierto(false)}>
      <div className="admin37caja" role="dialog" aria-modal="true" aria-labelledby="titulo37admin">
        <p className="marca37logo">
          tinta<span>.</span>
        </p>
        <h2 id="titulo37admin">Administración</h2>
        <Form37admin campo37correo={campo37correo} al37cancelar={() => poner37abierto(false)} />
      </div>
    </div>
  );
}
