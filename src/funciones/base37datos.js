// base de datos en un archivo json (datos/base.json)
// si no existe se crea con los datos de ejemplo (datos/semilla.json)
// npm run reiniciar borra base.json y vuelve a los datos de ejemplo
// OJO en Vercel: el sitio no puede escribir en sus carpetas, asi que usa /tmp. Esa copia es
// temporal: se pierde cuando Vercel reinicia el servidor y cada servidor tiene la suya.
// Sirve para probar; para guardar pedidos y cuentas de verdad hay que pasar esta base a Redis o Postgres.
import fs from "node:fs";
import path from "node:path";
import semilla37datos from "../../datos/semilla.json";

const ruta37base = process.env.VERCEL ? "/tmp/tinta-base.json" : path.join(process.cwd(), "datos", "base.json");

// devuelve todos los datos
export function leer37datos() {
  if (!fs.existsSync(ruta37base)) {
    fs.mkdirSync(path.dirname(ruta37base), { recursive: true });
    fs.writeFileSync(ruta37base, JSON.stringify(semilla37datos, null, 2));
  }
  return JSON.parse(fs.readFileSync(ruta37base, "utf8"));
}

// lee, hace un cambio y guarda
// ejemplo: cambiar37datos((todos37datos) => { todos37datos.vinos.push(nuevo37vino) })
export function cambiar37datos(funcion37cambio) {
  const todos37datos = leer37datos();
  const resultado37cambio = funcion37cambio(todos37datos);
  fs.writeFileSync(ruta37base, JSON.stringify(todos37datos, null, 2));
  return resultado37cambio;
}

// siguiente numero de id de una lista
export function siguiente37id(lista37datos, desde37numero = 0) {
  let mayor37id = desde37numero;
  for (const cada37cosa of lista37datos) {
    if (cada37cosa.id > mayor37id) mayor37id = cada37cosa.id;
  }
  return mayor37id + 1;
}
