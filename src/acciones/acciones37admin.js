"use server";
// ingreso al panel de administracion (Ctrl+S en la tienda, o la direccion /admin en el celular)
// - solo entran cuentas con rol administrador
// - el mensaje de error es siempre el mismo (no se sabe si el correo existe o es admin)
// - 5 intentos fallidos bloquean el ingreso 15 minutos
import { redirect } from "next/navigation";
import { leer37datos } from "@/funciones/base37datos";
import { clave37correcta, iniciar37panel, cerrar37panel, minutos37restantes, anotar37fallo, limpiar37fallos, hash37falso } from "@/funciones/manejo37sesion";
import { texto37campo, es37correo } from "@/funciones/revisar37campos";

const error37general = "Datos incorrectos.";

// devuelve el error y el correo escrito (la contraseña nunca se devuelve)
function fallo37(mensaje37error, correo37texto) {
  return { error: mensaje37error, correo: correo37texto };
}

export async function entrar37admin(_estado37previo, formulario37datos) {
  const minutos37faltan = await minutos37restantes();
  if (minutos37faltan > 0) {
    return fallo37(`Demasiados intentos. Prueba de nuevo en ${minutos37faltan} min.`, texto37campo(formulario37datos, "correo"));
  }

  const correo37texto = texto37campo(formulario37datos, "correo").toLowerCase();
  const clave37texto = texto37campo(formulario37datos, "clave");
  if (!es37correo(correo37texto) || !clave37texto || clave37texto.length > 200) {
    await anotar37fallo();
    return fallo37(error37general, correo37texto);
  }

  const persona37encontrada = leer37datos().usuarios.find((cada37usuario) => cada37usuario.correo === correo37texto);
  // se calcula el hash siempre, exista o no la cuenta, para que tarde lo mismo
  const clave37sirve = clave37correcta(clave37texto, persona37encontrada ? persona37encontrada.clave : hash37falso);

  if (!persona37encontrada || !clave37sirve || persona37encontrada.rol !== "administrador") {
    await anotar37fallo();
    return fallo37(error37general, correo37texto);
  }

  await limpiar37fallos();
  await iniciar37panel(persona37encontrada.id);
  redirect("/panel");
}

// sale del modo administrador (la tienda queda como cualquier visitante)
export async function salir37admin() {
  await cerrar37panel();
  redirect("/");
}
