"use server";
// calificar el proyecto (una sola vez por visitante)
import { revalidatePath } from "next/cache";
import { texto37campo, entero37campo } from "@/funciones/revisar37campos";
import { visitante37id, usuario37actual, ip37cliente } from "@/funciones/manejo37sesion";
import { guardar37calificacion, limite37envios, aspectos37calificar } from "@/funciones/registro37sitio";

export async function calificar37proyecto(_estado37previo, formulario37datos) {
  const estrellas37valor = entero37campo(formulario37datos, "estrellas", 1, 5);
  const nombre37texto = texto37campo(formulario37datos, "nombre").replace(/\s+/g, " ");
  const comentario37texto = texto37campo(formulario37datos, "comentario").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
  const aspectos37elegidos = [...new Set(formulario37datos.getAll("aspectos").map(String))].filter((cada37aspecto) => aspectos37calificar.includes(cada37aspecto));

  if (!estrellas37valor) return { error: "Elige de 1 a 5 estrellas." };
  if (nombre37texto.length < 2 || nombre37texto.length > 40) return { error: "Escribe tu nombre (entre 2 y 40 letras)." };
  if (comentario37texto.length > 500) return { error: "El comentario puede tener hasta 500 letras." };

  // campo escondido: las personas no lo ven; si viene lleno es un robot (se responde "ok" sin guardar)
  if (texto37campo(formulario37datos, "sitio_web")) return { ok: true, estrellas: estrellas37valor, nombre: nombre37texto };

  if (!(await limite37envios(await ip37cliente()))) return { error: "Demasiados envíos desde esta red. Prueba más tarde." };

  const id37visitante = await visitante37id(true);
  const persona37actual = await usuario37actual();
  const resultado37guardado = await guardar37calificacion({
    estrellas: estrellas37valor,
    nombre: nombre37texto,
    comentario: comentario37texto,
    aspectos: aspectos37elegidos,
    id37visitante,
    id37usuario: persona37actual?.id || null,
  });

  if (resultado37guardado.yaCalifico) {
    return { ok: true, yaCalifico: true, estrellas: resultado37guardado.resumen.estrellas, nombre: resultado37guardado.resumen.nombre };
  }
  revalidatePath("/panel/criticas");
  revalidatePath("/panel");
  return { ok: true, estrellas: estrellas37valor, nombre: nombre37texto };
}
