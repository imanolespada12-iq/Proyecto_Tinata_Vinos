"use server";
// acciones de la tienda (se ejecutan en el servidor)
// reglas:
// - el precio y el total los calcula el servidor; el navegador solo manda ids y cantidades
// - el stock se revisa y se descuenta en el mismo paso en que se crea el pedido
// - cada pedido guarda el nombre y precio del vino de ese momento
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { leer37datos, cambiar37datos, siguiente37id } from "@/funciones/base37datos";
import { iniciar37sesion, cerrar37sesion, usuario37actual, crear37hash, clave37correcta } from "@/funciones/manejo37sesion";
import { texto37campo, es37correo, error37form } from "@/funciones/revisar37campos";
import { fecha37hoy, precio37final } from "@/funciones/formato37datos";

// despues de entrar solo se vuelve a paginas de la tienda
function destino37seguro(ruta37pedida) {
  const es37interna = ruta37pedida.startsWith("/") && !ruta37pedida.startsWith("//") && !ruta37pedida.startsWith("/panel");
  return es37interna ? ruta37pedida : "/cuenta";
}

/* cuenta: ingresar */
export async function entrar37cuenta(_estado37previo, formulario37datos) {
  const correo37texto = texto37campo(formulario37datos, "correo").toLowerCase();
  const clave37texto = texto37campo(formulario37datos, "clave");

  if (!es37correo(correo37texto) || !clave37texto) {
    return error37form("Escribe tu correo y tu contraseña.", formulario37datos);
  }

  const persona37encontrada = leer37datos().usuarios.find((cada37usuario) => cada37usuario.correo === correo37texto);
  // mismo mensaje si no existe el correo, si la clave esta mal o si la cuenta es de administrador
  // (los administradores no entran como clientes: usan Ctrl+S o la direccion /admin)
  if (!persona37encontrada || !clave37correcta(clave37texto, persona37encontrada.clave) || persona37encontrada.rol === "administrador") {
    return error37form("Correo o contraseña incorrectos.", formulario37datos);
  }

  await iniciar37sesion(persona37encontrada.id);
  redirect(destino37seguro(texto37campo(formulario37datos, "volver")));
}

/* cuenta: registrarse (siempre con rol usuario) */
export async function crear37cuenta(_estado37previo, formulario37datos) {
  const nombre37texto = texto37campo(formulario37datos, "nombre");
  const correo37texto = texto37campo(formulario37datos, "correo").toLowerCase();
  const clave37texto = texto37campo(formulario37datos, "clave");

  if (nombre37texto.length < 3) return error37form("Escribe tu nombre completo.", formulario37datos);
  if (!es37correo(correo37texto)) return error37form("Escribe un correo válido, por ejemplo nombre@correo.com.", formulario37datos);
  if (clave37texto.length < 8) return error37form("La contraseña necesita al menos 8 caracteres.", formulario37datos);
  if (formulario37datos.get("mayor") !== "on") return error37form("Debes ser mayor de 18 años para comprar vino.", formulario37datos);

  const id37nuevo = cambiar37datos((todos37datos) => {
    const ya37existe = todos37datos.usuarios.some((cada37usuario) => cada37usuario.correo === correo37texto);
    if (ya37existe) return null;
    const usuario37nuevo = {
      id: siguiente37id(todos37datos.usuarios),
      nombre: nombre37texto,
      correo: correo37texto,
      clave: crear37hash(clave37texto),
      rol: "usuario",
    };
    todos37datos.usuarios.push(usuario37nuevo);
    return usuario37nuevo.id;
  });
  if (!id37nuevo) return error37form("Ya existe una cuenta con ese correo. Inicia sesión.", formulario37datos);

  await iniciar37sesion(id37nuevo);
  redirect(destino37seguro(texto37campo(formulario37datos, "volver")));
}

export async function salir37cuenta() {
  await cerrar37sesion();
  redirect("/");
}

/* compra: lista37items = [{ id, cantidad }] */
export async function comprar37carrito(lista37items) {
  const persona37actual = await usuario37actual();
  if (!persona37actual) return { necesita37cuenta: true };
  if (!Array.isArray(lista37items) || lista37items.length === 0) return { error: "Tu selección está vacía." };

  const resultado37compra = cambiar37datos((todos37datos) => {
    const lineas37pedido = [];
    for (const cada37item of lista37items) {
      const vino37encontrado = todos37datos.vinos.find((cada37vino) => cada37vino.id === Number(cada37item.id) && cada37vino.activo);
      if (!vino37encontrado) return { error: "Uno de los vinos ya no está disponible. Quítalo de tu selección." };
      if (!Number.isInteger(cada37item.cantidad) || cada37item.cantidad < 1) return { error: "Cantidad no válida." };
      if (vino37encontrado.stock < cada37item.cantidad) {
        return { error: `Solo quedan ${vino37encontrado.stock} botellas de ${vino37encontrado.nombre}.` };
      }
      lineas37pedido.push({ vino: vino37encontrado, cantidad: cada37item.cantidad });
    }

    // todo esta bien: recien ahora se descuenta el stock y se crea el pedido
    for (const cada37linea of lineas37pedido) {
      cada37linea.vino.stock -= cada37linea.cantidad;
    }
    const items37pedido = lineas37pedido.map((cada37linea) => ({
      id37vino: cada37linea.vino.id,
      nombre: cada37linea.vino.nombre,
      precio: precio37final(cada37linea.vino),
      cantidad: cada37linea.cantidad,
    }));
    const pedido37nuevo = {
      id: siguiente37id(todos37datos.pedidos, 1000),
      fecha: fecha37hoy(),
      id37usuario: persona37actual.id,
      cliente: persona37actual.nombre,
      items: items37pedido,
      total: items37pedido.reduce((suma37total, cada37item) => suma37total + cada37item.precio * cada37item.cantidad, 0),
      estado: "Pendiente",
    };
    todos37datos.pedidos.unshift(pedido37nuevo);
    return { id37pedido: pedido37nuevo.id };
  });

  revalidatePath("/", "layout");
  return resultado37compra;
}

/* reservas de catas */
export async function reservar37cata(formulario37datos) {
  const persona37actual = await usuario37actual();
  if (!persona37actual) redirect("/cuenta?volver=/catas&motivo=reserva");
  const id37cata = Number(formulario37datos.get("id37cata"));

  const resultado37reserva = cambiar37datos((todos37datos) => {
    const cata37encontrada = todos37datos.catas.find((cada37cata) => cada37cata.id === id37cata);
    if (!cata37encontrada || cata37encontrada.fecha < fecha37hoy()) return "no-existe";
    const ya37reservo = todos37datos.reservas.some((cada37reserva) => cada37reserva.id37cata === id37cata && cada37reserva.id37usuario === persona37actual.id);
    if (ya37reservo) return "repetida";
    if (cata37encontrada.inscritos >= cata37encontrada.cupos) return "llena";
    cata37encontrada.inscritos += 1;
    todos37datos.reservas.push({ id37cata: id37cata, id37usuario: persona37actual.id });
    return "ok";
  });
  redirect(`/catas?reserva=${resultado37reserva}&cata=${id37cata}`);
}

/* contacto */
export async function enviar37mensaje(_estado37previo, formulario37datos) {
  const mensaje37nuevo = {
    nombre: texto37campo(formulario37datos, "nombre"),
    correo: texto37campo(formulario37datos, "correo"),
    motivo: texto37campo(formulario37datos, "motivo"),
    mensaje: texto37campo(formulario37datos, "mensaje"),
  };
  if (!mensaje37nuevo.nombre) return error37form("Escribe tu nombre.", formulario37datos);
  if (!es37correo(mensaje37nuevo.correo)) return error37form("Usa un correo válido, por ejemplo nombre@correo.com.", formulario37datos);
  if (!mensaje37nuevo.motivo) return error37form("Elige el motivo del mensaje.", formulario37datos);
  if (mensaje37nuevo.mensaje.length < 10) return error37form("Cuéntanos un poco más (mínimo 10 caracteres).", formulario37datos);

  cambiar37datos((todos37datos) => {
    todos37datos.mensajes.unshift({ id: siguiente37id(todos37datos.mensajes), fecha: fecha37hoy(), ...mensaje37nuevo });
  });
  return { ok: true };
}
