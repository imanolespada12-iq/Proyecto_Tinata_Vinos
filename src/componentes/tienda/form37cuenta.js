"use client";
// formulario para ingresar o crear cuenta
// este formulario es solo para clientes; el panel de administracion tiene su propio ingreso
import { useActionState } from "react";
import Link from "next/link";
import { entrar37cuenta, crear37cuenta } from "@/acciones/acciones37tienda";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";

export default function Form37cuenta({ modo37form, volver37ruta }) {
  const es37registro = modo37form === "registro";
  const [estado37form, accion37form, esta37enviando] = useActionState(es37registro ? crear37cuenta : entrar37cuenta, {});
  const valores37form = estado37form.valores || {};

  function ruta37pestana(modo37nuevo) {
    return `/cuenta?modo=${modo37nuevo}${volver37ruta ? `&volver=${encodeURIComponent(volver37ruta)}` : ""}`;
  }

  return (
    <>
      <div className="pestanas37cuenta" role="tablist" aria-label="Acceso">
        <Link role="tab" aria-selected={!es37registro} href={ruta37pestana("ingresar")} replace>
          Iniciar sesión
        </Link>
        <Link role="tab" aria-selected={es37registro} href={ruta37pestana("registro")} replace>
          Crear cuenta
        </Link>
      </div>

      <h1>{es37registro ? "Crea tu cuenta" : "Bienvenido de nuevo"}</h1>

      <form action={accion37form}>
        <input type="hidden" name="volver" value={volver37ruta || "/cuenta"} />
        <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>

        {es37registro && (
          <label className="campo37form">
            <span className="campo37etiqueta">Nombre completo</span>
            <input className="control37campo" name="nombre" autoComplete="name" required minLength={3} defaultValue={valores37form.nombre} />
          </label>
        )}
        <label className="campo37form">
          <span className="campo37etiqueta">Correo electrónico</span>
          <input className="control37campo" name="correo" type="email" autoComplete="email" required defaultValue={valores37form.correo} />
        </label>
        <label className="campo37form">
          <span className="campo37etiqueta">Contraseña</span>
          <input
            className="control37campo"
            name="clave"
            type="password"
            required
            minLength={es37registro ? 8 : undefined}
            autoComplete={es37registro ? "new-password" : "current-password"}
          />
          {es37registro && <span className="ayuda37texto">Mínimo 8 caracteres.</span>}
        </label>
        {es37registro && (
          <label className="casilla37form">
            <input type="checkbox" name="mayor" required defaultChecked={valores37form.mayor === "on"} />
            <span>Confirmo que soy mayor de 18 años</span>
          </label>
        )}

        <button className="boton37base boton37primario boton37bloque" disabled={esta37enviando}>
          {esta37enviando ? "Un momento…" : es37registro ? "Crear cuenta" : "Iniciar sesión"}
        </button>
      </form>

    </>
  );
}
