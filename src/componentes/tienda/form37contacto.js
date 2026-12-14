"use client";
// formulario de contacto (el servidor lo revisa con enviar37mensaje)
import { useActionState } from "react";
import { enviar37mensaje } from "@/acciones/acciones37tienda";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";

export default function Form37contacto() {
  // estado37form = lo que devolvio la accion: { error, valores } o { ok: true }
  const [estado37form, accion37form, esta37enviando] = useActionState(enviar37mensaje, {});
  const valores37form = estado37form.valores || {};

  if (estado37form.ok) {
    return <Aviso37mensaje tipo37aviso="ok">Mensaje enviado. Te respondemos en 24 horas hábiles.</Aviso37mensaje>;
  }

  return (
    <form action={accion37form} className="contacto37form">
      <h2>Escríbenos</h2>
      <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
      <div className="campos37dos">
        <label className="campo37form">
          <span className="campo37etiqueta">Nombre</span>
          <input className="control37campo" name="nombre" autoComplete="name" required defaultValue={valores37form.nombre} />
        </label>
        <label className="campo37form">
          <span className="campo37etiqueta">Correo electrónico</span>
          <input className="control37campo" name="correo" type="email" autoComplete="email" required defaultValue={valores37form.correo} />
        </label>
      </div>
      <label className="campo37form">
        <span className="campo37etiqueta">Motivo</span>
        <select className="control37campo" name="motivo" required defaultValue={valores37form.motivo || ""}>
          <option value="">Elige una opción</option>
          <option>Pedido especial</option>
          <option>Regalo corporativo</option>
          <option>Catas y eventos</option>
          <option>Estado de mi pedido</option>
          <option>Otro</option>
        </select>
      </label>
      <label className="campo37form">
        <span className="campo37etiqueta">Mensaje</span>
        <textarea className="control37campo" name="mensaje" minLength={10} required defaultValue={valores37form.mensaje} />
      </label>
      <button className="boton37base boton37primario" disabled={esta37enviando}>
        {esta37enviando ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
