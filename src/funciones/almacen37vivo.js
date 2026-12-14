// almacen de datos "vivos": visitas, calificaciones y bloqueo de intentos
// - en Vercel usa Upstash Redis (base de datos gratis que se conecta desde Storage > Marketplace)
//   porque Vercel borra los archivos que el sitio escribe
// - en tu computadora (sin Redis) guarda todo en datos/vivo.json
// las variables las agrega Vercel solas al conectar Upstash:
//   UPSTASH_REDIS_REST_URL y UPSTASH_REDIS_REST_TOKEN (o KV_REST_API_URL y KV_REST_API_TOKEN)
import fs from "node:fs";
import path from "node:path";

const url37redis = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token37redis = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const hay37redis = Boolean(url37redis && token37redis);
// true cuando el sitio esta en Vercel pero todavia no se conecto Redis (los datos se perderian)
export const falta37redis = Boolean(process.env.VERCEL) && !hay37redis;

const prefijo37clave = "tinta:";

async function orden37redis(...partes37orden) {
  const respuesta37redis = await fetch(url37redis, {
    method: "POST",
    headers: { Authorization: `Bearer ${token37redis}`, "Content-Type": "application/json" },
    body: JSON.stringify(partes37orden),
    cache: "no-store",
  });
  const datos37respuesta = await respuesta37redis.json();
  if (!respuesta37redis.ok || datos37respuesta.error) throw new Error(datos37respuesta.error || "Error de Redis");
  return datos37respuesta.result;
}

/* respaldo en archivo (para trabajar en tu computadora) */
const ruta37archivo = process.env.VERCEL ? "/tmp/tinta-vivo.json" : path.join(process.cwd(), "datos", "vivo.json");

function leer37archivo() {
  try {
    return JSON.parse(fs.readFileSync(ruta37archivo, "utf8"));
  } catch (e) {
    return { cadenas: {}, numeros: {}, conjuntos: {}, hashes: {} };
  }
}
function guardar37archivo(todo37vivo) {
  fs.mkdirSync(path.dirname(ruta37archivo), { recursive: true });
  fs.writeFileSync(ruta37archivo, JSON.stringify(todo37vivo));
}
// lee, cambia y guarda sin pausas en medio (en un mismo servidor no se pisan los cambios)
function cambiar37archivo(funcion37cambio) {
  const todo37vivo = leer37archivo();
  const resultado37cambio = funcion37cambio(todo37vivo);
  guardar37archivo(todo37vivo);
  return resultado37cambio;
}

/* textos (con vencimiento opcional en segundos) */
export async function leer37vivo(clave37texto) {
  if (hay37redis) return orden37redis("GET", prefijo37clave + clave37texto);
  const registro37 = leer37archivo().cadenas[clave37texto];
  if (!registro37 || (registro37.hasta && registro37.hasta < Date.now())) return null;
  return registro37.valor;
}

export async function escribir37vivo(clave37texto, valor37texto, segundos37vida = 0) {
  if (hay37redis) {
    const partes37orden = ["SET", prefijo37clave + clave37texto, valor37texto];
    if (segundos37vida) partes37orden.push("EX", String(segundos37vida));
    await orden37redis(...partes37orden);
    return;
  }
  cambiar37archivo((todo37vivo) => {
    todo37vivo.cadenas[clave37texto] = { valor: valor37texto, hasta: segundos37vida ? Date.now() + segundos37vida * 1000 : 0 };
  });
}

export async function borrar37vivo(clave37texto) {
  if (hay37redis) {
    await orden37redis("DEL", prefijo37clave + clave37texto);
    return;
  }
  cambiar37archivo((todo37vivo) => {
    delete todo37vivo.cadenas[clave37texto];
  });
}

/* contadores */
export async function sumar37vivo(clave37texto, cantidad37suma = 1) {
  if (hay37redis) return Number(await orden37redis("INCRBY", prefijo37clave + clave37texto, String(cantidad37suma)));
  return cambiar37archivo((todo37vivo) => {
    todo37vivo.numeros[clave37texto] = (todo37vivo.numeros[clave37texto] || 0) + cantidad37suma;
    return todo37vivo.numeros[clave37texto];
  });
}

export async function numero37vivo(clave37texto) {
  if (hay37redis) return Number((await orden37redis("GET", prefijo37clave + clave37texto)) || 0);
  return leer37archivo().numeros[clave37texto] || 0;
}

/* conjuntos (sin repetidos) */
// devuelve 1 si el miembro era nuevo, 0 si ya estaba
export async function agregar37conjunto(clave37texto, miembro37texto) {
  if (hay37redis) return Number(await orden37redis("SADD", prefijo37clave + clave37texto, miembro37texto));
  return cambiar37archivo((todo37vivo) => {
    const lista37conjunto = (todo37vivo.conjuntos[clave37texto] ||= []);
    if (lista37conjunto.includes(miembro37texto)) return 0;
    lista37conjunto.push(miembro37texto);
    return 1;
  });
}

export async function tamano37conjunto(clave37texto) {
  if (hay37redis) return Number(await orden37redis("SCARD", prefijo37clave + clave37texto));
  return (leer37archivo().conjuntos[clave37texto] || []).length;
}

/* tablas (campo -> valor) */
// guarda solo si el campo no existe: devuelve 1 si lo guardo, 0 si ya estaba (es atomico)
export async function fijar37campo_nuevo(clave37texto, campo37texto, valor37texto) {
  if (hay37redis) return Number(await orden37redis("HSETNX", prefijo37clave + clave37texto, campo37texto, valor37texto));
  return cambiar37archivo((todo37vivo) => {
    const tabla37campos = (todo37vivo.hashes[clave37texto] ||= {});
    if (campo37texto in tabla37campos) return 0;
    tabla37campos[campo37texto] = valor37texto;
    return 1;
  });
}

export async function fijar37campo(clave37texto, campo37texto, valor37texto) {
  if (hay37redis) {
    await orden37redis("HSET", prefijo37clave + clave37texto, campo37texto, valor37texto);
    return;
  }
  cambiar37archivo((todo37vivo) => {
    (todo37vivo.hashes[clave37texto] ||= {})[campo37texto] = valor37texto;
  });
}

export async function leer37campo(clave37texto, campo37texto) {
  if (hay37redis) return orden37redis("HGET", prefijo37clave + clave37texto, campo37texto);
  return (leer37archivo().hashes[clave37texto] || {})[campo37texto] ?? null;
}

export async function leer37tabla(clave37texto) {
  if (hay37redis) {
    const lista37plana = (await orden37redis("HGETALL", prefijo37clave + clave37texto)) || [];
    const tabla37campos = {};
    for (let posicion37 = 0; posicion37 < lista37plana.length; posicion37 += 2) {
      tabla37campos[lista37plana[posicion37]] = lista37plana[posicion37 + 1];
    }
    return tabla37campos;
  }
  return leer37archivo().hashes[clave37texto] || {};
}

export async function borrar37campo(clave37texto, campo37texto) {
  if (hay37redis) {
    await orden37redis("HDEL", prefijo37clave + clave37texto, campo37texto);
    return;
  }
  cambiar37archivo((todo37vivo) => {
    if (todo37vivo.hashes[clave37texto]) delete todo37vivo.hashes[clave37texto][campo37texto];
  });
}

export async function sumar37campo(clave37texto, campo37texto, cantidad37suma = 1) {
  if (hay37redis) return Number(await orden37redis("HINCRBY", prefijo37clave + clave37texto, campo37texto, String(cantidad37suma)));
  return cambiar37archivo((todo37vivo) => {
    const tabla37campos = (todo37vivo.hashes[clave37texto] ||= {});
    tabla37campos[campo37texto] = Number(tabla37campos[campo37texto] || 0) + cantidad37suma;
    return tabla37campos[campo37texto];
  });
}
