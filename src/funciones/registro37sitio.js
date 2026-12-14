// visitas y calificaciones del sitio
// - visitas: cuenta visitantes distintos (por cookie), visitas totales y visitas de hoy
// - calificaciones: 1 a 5 estrellas con nombre, aspectos y comentario; una sola por visitante
import { sumar37vivo, numero37vivo, agregar37conjunto, tamano37conjunto, sumar37campo, leer37campo, leer37tabla, fijar37campo, fijar37campo_nuevo, borrar37campo, leer37vivo, escribir37vivo } from "./almacen37vivo";
import { fecha37hoy } from "./formato37datos";

export const aspectos37calificar = ["Diseño", "Catálogo de vinos", "Facilidad para comprar", "Rapidez"];

/* visitas */

export async function registrar37visita(id37visitante) {
  await Promise.all([
    sumar37vivo("visitas:total"),
    agregar37conjunto("visitantes:unicos", id37visitante),
    sumar37campo("visitas:dias", fecha37hoy()),
  ]);
}

export async function resumen37visitas() {
  try {
    const [unicos37total, visitas37total, visitas37hoy] = await Promise.all([
      tamano37conjunto("visitantes:unicos"),
      numero37vivo("visitas:total"),
      leer37campo("visitas:dias", fecha37hoy()),
    ]);
    return { unicos: unicos37total, total: visitas37total, hoy: Number(visitas37hoy || 0) };
  } catch (e) {
    return { unicos: 0, total: 0, hoy: 0 };
  }
}

/* calificaciones */

const campo37persona = (id37visitante) => "v:" + id37visitante;
const campo37usuario = (id37usuario) => "u:" + id37usuario;

// si esta persona ya califico devuelve { id, estrellas, nombre }, si no null
export async function calificacion37previa(id37visitante, id37usuario) {
  try {
    const textos37busqueda = await Promise.all([
      id37visitante ? leer37campo("calificaron", campo37persona(id37visitante)) : null,
      id37usuario ? leer37campo("calificaron", campo37usuario(id37usuario)) : null,
    ]);
    const texto37previo = textos37busqueda.find(Boolean);
    return texto37previo ? JSON.parse(texto37previo) : null;
  } catch (e) {
    return null;
  }
}

// guarda la calificacion si esta persona aun no califico
// devuelve { ok: true, resumen } o { yaCalifico: true, resumen }
export async function guardar37calificacion({ estrellas, nombre, comentario, aspectos, id37visitante, id37usuario }) {
  const id37calificacion = await sumar37vivo("calificaciones:contador");
  const resumen37persona = JSON.stringify({ id: id37calificacion, estrellas, nombre });

  // "fijar si no existe" es atomico: dos envios al mismo tiempo no pasan los dos
  const guardo37visitante = await fijar37campo_nuevo("calificaron", campo37persona(id37visitante), resumen37persona);
  if (!guardo37visitante) {
    return { yaCalifico: true, resumen: JSON.parse((await leer37campo("calificaron", campo37persona(id37visitante))) || resumen37persona) };
  }
  if (id37usuario) {
    const guardo37usuario = await fijar37campo_nuevo("calificaron", campo37usuario(id37usuario), resumen37persona);
    if (!guardo37usuario) {
      // esta cuenta ya habia calificado desde otro navegador: se deja la anterior
      const previa37texto = await leer37campo("calificaron", campo37usuario(id37usuario));
      await fijar37campo("calificaron", campo37persona(id37visitante), previa37texto);
      return { yaCalifico: true, resumen: JSON.parse(previa37texto) };
    }
  }

  await fijar37campo(
    "calificaciones",
    String(id37calificacion),
    JSON.stringify({
      id: id37calificacion,
      estrellas,
      nombre,
      comentario,
      aspectos,
      fecha: new Date().toISOString(),
      cuenta: Boolean(id37usuario),
    })
  );
  return { ok: true, resumen: { id: id37calificacion, estrellas, nombre } };
}

// todas las calificaciones, de la mas nueva a la mas vieja
export async function todas37calificaciones() {
  const tabla37guardada = await leer37tabla("calificaciones");
  const lista37calificaciones = [];
  for (const texto37calificacion of Object.values(tabla37guardada)) {
    try {
      lista37calificaciones.push(JSON.parse(texto37calificacion));
    } catch (e) {
      /* se ignora una fila danada */
    }
  }
  return lista37calificaciones.sort((cal37a, cal37b) => cal37b.id - cal37a.id);
}

export async function borrar37calificacion(id37calificacion) {
  await borrar37campo("calificaciones", String(id37calificacion));
}

// limite por red para que un robot no llene el registro: 5 envios por hora desde la misma IP
// (no se usa 1 solo porque en los celulares muchas personas comparten la misma IP)
export async function limite37envios(ip37texto, maximo37envios = 5, segundos37vida = 3600) {
  const clave37limite = "limite:cal:" + ip37texto;
  const usados37antes = Number((await leer37vivo(clave37limite)) || 0);
  if (usados37antes >= maximo37envios) return false;
  await escribir37vivo(clave37limite, String(usados37antes + 1), segundos37vida);
  return true;
}
