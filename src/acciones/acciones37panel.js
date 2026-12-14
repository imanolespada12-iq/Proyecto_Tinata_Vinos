"use server";
// acciones del panel de administracion (se ejecutan en el servidor)
// cada accion revisa primero que la persona sea administrador con pedir37admin()
// reglas:
// - pedidos: entregado y cancelado son estados finales; cancelar devuelve las botellas al stock
// - catas: los cupos no pueden quedar por debajo de los inscritos
// - horario: la hora de cierre debe ser despues de la de apertura
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { leer37datos, cambiar37datos, siguiente37id } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { borrar37calificacion } from "@/funciones/registro37sitio";
import { texto37campo, entero37campo, es37fecha, es37hora, error37form } from "@/funciones/revisar37campos";
import { tipos37vino, sensaciones37vino, estados37pedido, estados37finales } from "@/funciones/formato37datos";

/* vinos */
export async function guardar37vino(_estado37previo, formulario37datos) {
  await pedir37admin();
  const id37vino = Number(formulario37datos.get("id")) || null;
  const anio37actual = new Date().getFullYear();
  const datos37vino = {
    nombre: texto37campo(formulario37datos, "nombre"),
    tipo: texto37campo(formulario37datos, "tipo"),
    region: texto37campo(formulario37datos, "region"),
    uva: texto37campo(formulario37datos, "uva"),
    anio: entero37campo(formulario37datos, "anio", 1950, anio37actual),
    precio: entero37campo(formulario37datos, "precio", 1),
    oferta: entero37campo(formulario37datos, "oferta", 0, 90),
    stock: entero37campo(formulario37datos, "stock", 0),
    nota: texto37campo(formulario37datos, "nota"),
    color: texto37campo(formulario37datos, "color"),
    sensacion: texto37campo(formulario37datos, "sensacion"),
    imagen: texto37campo(formulario37datos, "imagen"),
    descripcion: texto37campo(formulario37datos, "descripcion"),
    recomendado: formulario37datos.get("recomendado") === "on",
    activo: formulario37datos.get("activo") === "on",
  };

  if (!datos37vino.nombre) return error37form("El nombre es obligatorio.", formulario37datos);
  if (!tipos37vino.includes(datos37vino.tipo)) return error37form("Elige un tipo de vino válido.", formulario37datos);
  if (!datos37vino.region || !datos37vino.uva) return error37form("Indica la región y la uva.", formulario37datos);
  if (datos37vino.anio === null) return error37form(`La añada debe estar entre 1950 y ${anio37actual}.`, formulario37datos);
  if (datos37vino.precio === null) return error37form("El precio debe ser un número entero mayor a 0.", formulario37datos);
  if (datos37vino.oferta === null) return error37form("La oferta va de 0 (sin oferta) a 90 %.", formulario37datos);
  if (datos37vino.stock === null) return error37form("El stock debe ser 0 o más botellas.", formulario37datos);
  if (!/^#[0-9a-f]{6}$/i.test(datos37vino.color)) return error37form("Elige un color válido.", formulario37datos);
  if (!sensaciones37vino.includes(datos37vino.sensacion)) return error37form("Elige una sensación.", formulario37datos);
  if (datos37vino.imagen && !/^(https:\/\/|\/)/.test(datos37vino.imagen)) {
    return error37form("La imagen debe ser un enlace https:// o una ruta que empiece con /.", formulario37datos);
  }

  const se37guardo = cambiar37datos((todos37datos) => {
    if (!id37vino) {
      todos37datos.vinos.push({ id: siguiente37id(todos37datos.vinos), ...datos37vino });
      return true;
    }
    const vino37encontrado = todos37datos.vinos.find((cada37vino) => cada37vino.id === id37vino);
    if (!vino37encontrado) return false;
    Object.assign(vino37encontrado, datos37vino);
    return true;
  });
  if (!se37guardo) return error37form("Ese vino ya no existe.", formulario37datos);
  revalidatePath("/", "layout");
  redirect(`/panel/vinos?aviso=${id37vino ? "actualizado" : "creado"}`);
}

export async function borrar37vino(formulario37datos) {
  await pedir37admin();
  const id37vino = Number(formulario37datos.get("id"));
  cambiar37datos((todos37datos) => {
    todos37datos.vinos = todos37datos.vinos.filter((cada37vino) => cada37vino.id !== id37vino);
  });
  revalidatePath("/", "layout");
  redirect("/panel/vinos?aviso=eliminado");
}

/* pedidos */
export async function cambiar37estado(formulario37datos) {
  await pedir37admin();
  const id37pedido = Number(formulario37datos.get("id"));
  const estado37nuevo = texto37campo(formulario37datos, "estado");
  if (!estados37pedido.includes(estado37nuevo)) return;

  cambiar37datos((todos37datos) => {
    const pedido37encontrado = todos37datos.pedidos.find((cada37pedido) => cada37pedido.id === id37pedido);
    if (!pedido37encontrado) return;
    if (estados37finales.includes(pedido37encontrado.estado)) return;
    if (estado37nuevo === "Cancelado") {
      // devolver las botellas al stock
      for (const cada37item of pedido37encontrado.items) {
        const vino37encontrado = todos37datos.vinos.find((cada37vino) => cada37vino.id === cada37item.id37vino);
        if (vino37encontrado) vino37encontrado.stock += cada37item.cantidad;
      }
    }
    pedido37encontrado.estado = estado37nuevo;
  });
  revalidatePath("/panel", "layout");
}

/* catas */
export async function guardar37cata(_estado37previo, formulario37datos) {
  await pedir37admin();
  const id37cata = Number(formulario37datos.get("id")) || null;
  const datos37cata = {
    titulo: texto37campo(formulario37datos, "titulo"),
    fecha: texto37campo(formulario37datos, "fecha"),
    hora: texto37campo(formulario37datos, "hora"),
    lugar: texto37campo(formulario37datos, "lugar"),
    tipo: texto37campo(formulario37datos, "tipo"),
    cupos: entero37campo(formulario37datos, "cupos", 1),
    precio: entero37campo(formulario37datos, "precio", 0),
    descripcion: texto37campo(formulario37datos, "descripcion"),
  };
  if (!datos37cata.titulo) return error37form("El título es obligatorio.", formulario37datos);
  if (!es37fecha(datos37cata.fecha) || !es37hora(datos37cata.hora)) return error37form("Indica la fecha y la hora.", formulario37datos);
  if (!datos37cata.lugar) return error37form("Indica el lugar.", formulario37datos);
  if (!tipos37vino.includes(datos37cata.tipo)) return error37form("Elige el tipo de vino de la cata.", formulario37datos);
  if (datos37cata.cupos === null) return error37form("Debe haber al menos 1 cupo.", formulario37datos);
  if (datos37cata.precio === null) return error37form("El precio debe ser 0 (gratis) o más.", formulario37datos);

  const resultado37cata = cambiar37datos((todos37datos) => {
    if (!id37cata) {
      todos37datos.catas.push({ id: siguiente37id(todos37datos.catas), inscritos: 0, ...datos37cata });
      return "ok";
    }
    const cata37encontrada = todos37datos.catas.find((cada37cata) => cada37cata.id === id37cata);
    if (!cata37encontrada) return "no-existe";
    if (datos37cata.cupos < cata37encontrada.inscritos) return "cupos";
    Object.assign(cata37encontrada, datos37cata);
    return "ok";
  });
  if (resultado37cata === "no-existe") return error37form("Esa cata ya no existe.", formulario37datos);
  if (resultado37cata === "cupos") return error37form("Los cupos no pueden ser menos que las personas ya inscritas.", formulario37datos);
  revalidatePath("/", "layout");
  redirect(`/panel/catas?aviso=${id37cata ? "actualizada" : "creada"}`);
}

export async function borrar37cata(formulario37datos) {
  await pedir37admin();
  const id37cata = Number(formulario37datos.get("id"));
  cambiar37datos((todos37datos) => {
    todos37datos.catas = todos37datos.catas.filter((cada37cata) => cada37cata.id !== id37cata);
    todos37datos.reservas = todos37datos.reservas.filter((cada37reserva) => cada37reserva.id37cata !== id37cata);
  });
  revalidatePath("/", "layout");
  redirect("/panel/catas?aviso=eliminada");
}

/* horario de atencion */
export async function guardar37horario(_estado37previo, formulario37datos) {
  await pedir37admin();
  const dias37nuevos = leer37datos().horarios.map((cada37dia, numero37dia) => ({
    dia: cada37dia.dia,
    cerrado: formulario37datos.get(`cerrado-${numero37dia}`) === "on",
    abre: texto37campo(formulario37datos, `abre-${numero37dia}`),
    cierra: texto37campo(formulario37datos, `cierra-${numero37dia}`),
  }));

  const dia37malo = dias37nuevos.find(
    (cada37dia) => !cada37dia.cerrado && (!es37hora(cada37dia.abre) || !es37hora(cada37dia.cierra) || cada37dia.abre >= cada37dia.cierra)
  );
  if (dia37malo) {
    return error37form(`Revisa el ${dia37malo.dia}: la hora de cierre debe ser después de la de apertura.`, formulario37datos);
  }

  cambiar37datos((todos37datos) => {
    todos37datos.horarios = dias37nuevos.map((cada37dia) => (cada37dia.cerrado ? { ...cada37dia, abre: "", cierra: "" } : cada37dia));
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

/* usuarios: cambiar el rol (usuario o administrador) */
export async function cambiar37rol(formulario37datos) {
  const admin37actual = await pedir37admin();
  const id37usuario = Number(formulario37datos.get("id"));
  const rol37nuevo = texto37campo(formulario37datos, "rol");
  if (rol37nuevo !== "usuario" && rol37nuevo !== "administrador") return;
  if (id37usuario === admin37actual.id) return; // nadie se quita su propio rol de administrador

  cambiar37datos((todos37datos) => {
    const persona37encontrada = todos37datos.usuarios.find((cada37usuario) => cada37usuario.id === id37usuario);
    if (persona37encontrada) persona37encontrada.rol = rol37nuevo;
  });
  revalidatePath("/panel/usuarios");
}

/* criticas (calificaciones del sitio) */
export async function borrar37critica(formulario37datos) {
  await pedir37admin();
  const id37critica = Number(formulario37datos.get("id"));
  if (Number.isInteger(id37critica) && id37critica > 0) await borrar37calificacion(id37critica);
  revalidatePath("/panel/criticas");
  revalidatePath("/panel");
  redirect("/panel/criticas?aviso=eliminada");
}
