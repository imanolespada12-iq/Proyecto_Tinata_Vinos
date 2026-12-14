"use client";
// formulario de ingreso del administrador (se usa en la ventana de Ctrl+S y en la pagina /admin)
import { useActionState } from "react";
import { entrar37admin } from "@/acciones/acciones37admin";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";

export default function Form37admin({ campo37correo, al37cancelar }) {
  const [estado37form, accion37form, esta37enviando] = useActionState(entrar37admin, {});

  return (
    <form action={accion37form} autoComplete="off">
      <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
      <label className="campo37form">
        <span className="campo37etiqueta">Correo</span>
        <input ref={campo37correo} className="control37campo" name="correo" type="email" required autoComplete="off" defaultValue={estado37form.correo || ""} />
      </label>
      <label className="campo37form">
        <span className="campo37etiqueta">Contraseña</span>
        <input className="control37campo" name="clave" type="password" required maxLength={200} autoComplete="off" />
      </label>
      <button className="boton37base boton37primario boton37bloque" disabled={esta37enviando}>
        {esta37enviando ? "Verificando…" : "Entrar como administrador"}
      </button>
      {al37cancelar && (
        <button type="button" className="boton37base boton37linea boton37bloque" onClick={al37cancelar}>
          Cancelar
        </button>
      )}
    </form>
  );
}
