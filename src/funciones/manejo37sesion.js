// sesiones y contraseñas (solo corre en el servidor)
// - las contraseñas se guardan con hash (scrypt + sal), nunca como texto
// - la sesion es una cookie que javascript del navegador no puede leer
//   y que lleva una firma: si alguien la cambia, la firma ya no coincide
// - la tienda y el panel usan cookies distintas: entrar a la tienda como administrador
//   NO abre el panel. El panel se abre solo con Ctrl+S (ver atajo37admin) y dura 2 horas
// - el ingreso al panel se bloquea 15 minutos despues de 5 intentos fallidos
// - las cuentas de administrador NO pueden entrar como clientes (solo por Ctrl+S o /admin)
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { leer37datos } from "./base37datos";
import { leer37vivo, escribir37vivo, borrar37vivo } from "./almacen37vivo";

// en produccion pon tu propia frase en .env.local (clave_secreta=...)
const frase37secreta = process.env.clave_secreta || "frase-de-prueba-cambiala";
const nombre37cookie = "tinta37sesion";
const nombre37cookiepanel = "tinta37panel";
const horas37sesion = 24 * 7; // una semana
const horas37panel = 2; // el panel pide volver a entrar cada 2 horas

/* contraseñas */

export function crear37hash(clave37texto) {
  const sal37azar = crypto.randomBytes(16).toString("hex");
  const hash37clave = crypto.scryptSync(clave37texto, sal37azar, 32).toString("hex");
  return sal37azar + ":" + hash37clave;
}

export function clave37correcta(clave37texto, clave37guardada) {
  const [sal37azar, hash37clave] = String(clave37guardada).split(":");
  if (!sal37azar || !hash37clave) return false;
  const hash37nuevo = crypto.scryptSync(clave37texto, sal37azar, 32);
  return crypto.timingSafeEqual(hash37nuevo, Buffer.from(hash37clave, "hex"));
}

/* cookie firmada */

function firmar37texto(texto37cuerpo) {
  return crypto.createHmac("sha256", frase37secreta).update(texto37cuerpo).digest("base64url");
}

async function guardar37cookie(nombre37guardar, id37usuario, horas37vida, tipo37same) {
  const vence37fecha = Date.now() + horas37vida * 3600 * 1000;
  const cuerpo37cookie = Buffer.from(JSON.stringify({ id: id37usuario, vence: vence37fecha })).toString("base64url");
  const almacen37cookies = await cookies();
  almacen37cookies.set(nombre37guardar, cuerpo37cookie + "." + firmar37texto(nombre37guardar + cuerpo37cookie), {
    httpOnly: true,
    sameSite: tipo37same,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: horas37vida * 3600,
  });
}

export async function iniciar37sesion(id37usuario) {
  await guardar37cookie(nombre37cookie, id37usuario, horas37sesion, "lax");
}

export async function iniciar37panel(id37usuario) {
  await guardar37cookie(nombre37cookiepanel, id37usuario, horas37panel, "strict");
}

export async function cerrar37sesion() {
  const almacen37cookies = await cookies();
  almacen37cookies.set(nombre37cookie, "", { path: "/", maxAge: 0 });
  almacen37cookies.set(nombre37cookiepanel, "", { path: "/", maxAge: 0 });
}

// devuelve el id guardado en la cookie pedida, o null si no hay sesion valida
async function leer37cookie(nombre37leer) {
  const almacen37cookies = await cookies();
  const valor37cookie = almacen37cookies.get(nombre37leer)?.value;
  if (!valor37cookie) return null;

  const [cuerpo37cookie, firma37cookie] = valor37cookie.split(".");
  if (!cuerpo37cookie || !firma37cookie) return null;
  const firma37esperada = firmar37texto(nombre37leer + cuerpo37cookie);
  const a37 = Buffer.from(firma37cookie);
  const b37 = Buffer.from(firma37esperada);
  if (a37.length !== b37.length || !crypto.timingSafeEqual(a37, b37)) return null;

  try {
    const datos37cookie = JSON.parse(Buffer.from(cuerpo37cookie, "base64url").toString());
    if (datos37cookie.vence < Date.now()) return null;
    return datos37cookie.id;
  } catch (e) {
    return null;
  }
}

function leer37sesion() {
  return leer37cookie(nombre37cookie);
}

/* bloqueo por intentos fallidos del ingreso al panel (se guarda en el almacen vivo: Redis en Vercel) */
const maximo37intentos = 5;
const minutos37bloqueo = 15;

export async function ip37cliente() {
  const cabeceras37 = await headers();
  return (cabeceras37.get("x-forwarded-for") || cabeceras37.get("x-real-ip") || "local").split(",")[0].trim();
}

async function leer37registro() {
  const texto37registro = await leer37vivo("bloqueo:" + (await ip37cliente()));
  try {
    return texto37registro ? JSON.parse(texto37registro) : null;
  } catch (e) {
    return null;
  }
}

// devuelve los minutos que faltan si esta bloqueado, o 0
export async function minutos37restantes() {
  const registro37 = await leer37registro();
  if (!registro37 || !registro37.hasta || registro37.hasta < Date.now()) return 0;
  return Math.ceil((registro37.hasta - Date.now()) / 60000);
}

export async function anotar37fallo() {
  let registro37 = (await leer37registro()) || { cuenta: 0, hasta: 0 };
  if (registro37.hasta && registro37.hasta < Date.now()) registro37 = { cuenta: 0, hasta: 0 };
  registro37.cuenta += 1;
  if (registro37.cuenta >= maximo37intentos) registro37.hasta = Date.now() + minutos37bloqueo * 60000;
  await escribir37vivo("bloqueo:" + (await ip37cliente()), JSON.stringify(registro37), minutos37bloqueo * 60 + 60);
}

export async function limpiar37fallos() {
  await borrar37vivo("bloqueo:" + (await ip37cliente()));
}

/* visitante: un codigo al azar en una cookie (sirve para contar visitas y para calificar una sola vez) */
const nombre37cookievisitante = "tinta37visitante";

// con crear37si_falta solo se puede usar en acciones y rutas de api (las paginas no pueden guardar cookies)
export async function visitante37id(crear37si_falta = false) {
  const almacen37cookies = await cookies();
  const valor37actual = almacen37cookies.get(nombre37cookievisitante)?.value;
  if (valor37actual && /^[a-f0-9]{32}$/.test(valor37actual)) return valor37actual;
  if (!crear37si_falta) return null;
  const id37nuevo = crypto.randomBytes(16).toString("hex");
  almacen37cookies.set(nombre37cookievisitante, id37nuevo, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return id37nuevo;
}

// cierra solo la sesion del panel (la tienda sigue igual)
export async function cerrar37panel() {
  const almacen37cookies = await cookies();
  almacen37cookies.set(nombre37cookiepanel, "", { path: "/", maxAge: 0 });
}

// hash falso: se compara igual cuando el correo no existe, para que tarde lo mismo
export const hash37falso = crear37hash("sin-cuenta");

/* atajos para paginas y acciones */

// persona con sesion (datos frescos de la base) o null
export async function usuario37actual() {
  const id37usuario = await leer37sesion();
  if (!id37usuario) return null;
  const persona37encontrada = leer37datos().usuarios.find((cada37usuario) => cada37usuario.id === id37usuario);
  // una cuenta de administrador no es una cuenta de cliente: se ignora aunque tenga cookie
  if (!persona37encontrada || persona37encontrada.rol === "administrador") return null;
  return {
    id: persona37encontrada.id,
    nombre: persona37encontrada.nombre,
    correo: persona37encontrada.correo,
    rol: persona37encontrada.rol,
  };
}

// ¿hay una sesion de panel valida de un administrador? (devuelve la persona o null)
export async function admin37actual() {
  const id37usuario = await leer37cookie(nombre37cookiepanel);
  if (!id37usuario) return null;
  const persona37encontrada = leer37datos().usuarios.find((cada37usuario) => cada37usuario.id === id37usuario);
  if (!persona37encontrada || persona37encontrada.rol !== "administrador") return null;
  return {
    id: persona37encontrada.id,
    nombre: persona37encontrada.nombre,
    correo: persona37encontrada.correo,
    rol: persona37encontrada.rol,
  };
}

// usar al inicio de cada pagina y accion del panel:
// sin sesion de panel -> a la tienda (no se muestra que el panel existe)
export async function pedir37admin() {
  const persona37admin = await admin37actual();
  if (!persona37admin) redirect("/");
  return persona37admin;
}
