# tinta, tienda de vinos

Proyecto hecho con Next.js 16 (React 19) y JavaScript. Los estilos son CSS propio, sin librerías.

## cómo abrirlo

Hace falta Node.js 20 o más nuevo.

```
npm install
npm run dev
```

Luego abre http://localhost:3000

| comando | para qué sirve |
|---|---|
| `npm run dev` | modo desarrollo, se recarga solo |
| `npm run build` y luego `npm start` | versión final |
| `npm run reiniciar` | borra `datos/base.json` y vuelve a los datos de ejemplo |

## cuentas de prueba

| rol | correo | contraseña |
|---|---|---|
| administrador | admin@tinta.bo | admin37tinta |
| usuario | cliente@tinta.bo | cliente123 |

Las cuentas de prueba ya no se muestran en la página. Cambia la contraseña del administrador antes de publicar.

## acceso al panel de administración

El panel no tiene botón ni enlace en la tienda. Para entrar:

- **Computadora:** estando en cualquier página de la tienda, pulsa **Ctrl + S** (en Mac, **Cmd + S**). Se abre una ventana de ingreso.
- **Celular:** escribe **/admin** al final de la dirección del sitio (por ejemplo `https://tu-sitio.vercel.app/admin`).

Escribe el correo y la contraseña del administrador y te lleva al dashboard en `/panel`. Mientras tengas la sesión activa (2 horas):

- Ves arriba de la tienda una barra negra "Modo administrador" con **Ir al panel** y **Salir**, así recorres el sitio y el panel.
- Ctrl + S (o `/admin`) te lleva directo al panel.
- Tus visitas no se cuentan en el contador.

Reglas de seguridad:

- Las cuentas de administrador **no pueden entrar como clientes** por «Ingresar». Solo entran por Ctrl + S o `/admin`.
- Registrarse en la tienda siempre crea una cuenta de usuario. Para dar rol de administrador a otra persona: Panel > Usuarios.
- El panel usa su propia cookie (solo servidor, `SameSite=Strict`) y pide volver a entrar cada 2 horas.
- 5 intentos fallidos bloquean el ingreso 15 minutos (se guarda en Redis cuando está conectado).
- Los errores no dicen si el correo existe o si es administrador.
- Quien escriba `/panel` sin sesión de administrador vuelve al inicio.

## visitantes y calificaciones

- **Contador de visitantes:** cuenta personas distintas (por cookie), visitas totales (una por sesión del navegador, no por recarga) y visitas de hoy. No cuenta robots ni al administrador. Se ve en el pie de la tienda ("Visitantes") y completo en Panel > Resumen.
- **Calificar el proyecto:** barra pequeña arriba del inicio. Se toca una estrella y se abre una ventana con nombre, aspectos (opcional) y comentario (opcional). Cada visitante califica **una sola vez**: el servidor lo revisa con la cookie del visitante y, si inició sesión, también con su cuenta. También hay un campo trampa para robots y un límite de 5 envíos por hora desde la misma red.
- **Críticas:** el administrador las ve en Panel > Críticas (promedio, reparto por estrellas, lo que gustó y cada comentario). Puede eliminar una crítica; esa persona no puede volver a calificar.
- Limitación: quien borre las cookies de su navegador pasa a ser un visitante nuevo y podría calificar otra vez. Es la forma de identificar visitantes sin pedirles cuenta.

## publicar en Vercel

1. Sube el proyecto a GitHub y créalo en Vercel (Add New > Project).
2. En el proyecto de Vercel: **Settings > Environment Variables** y agrega `clave_secreta` con una frase larga.
3. En **Storage > Marketplace** elige **Upstash Redis** (plan gratis) y conéctalo al proyecto. Vercel agrega solo `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` (o `KV_REST_API_URL` y `KV_REST_API_TOKEN`; el sitio acepta ambas).
4. Vuelve a publicar (Redeploy).

Con Redis conectado se guardan de forma permanente: visitas, calificaciones y bloqueo de intentos. Sin Redis, en Vercel esos datos se pierden cuando el servidor se reinicia y el panel muestra un aviso amarillo.

**Importante:** pedidos, cuentas, stock y catálogo siguen en `datos/base.json`. Vercel no deja escribir en sus carpetas, así que ahí el sitio usa una copia temporal en `/tmp` (se pierde al reiniciar y cada servidor tiene la suya). Sirve para mostrar el sitio, pero para vender de verdad hay que pasar esa base a Redis o Postgres.

## carpetas

```
tinta-vinos/
├── datos/
│   └── semilla.json            datos de ejemplo (base.json se crea solo)
├── public/
│   └── favicon.svg
└── src/
    ├── app/                    paginas (next usa el nombre de las carpetas como direccion)
    │   ├── layout.js           plantilla principal
    │   ├── estilos/
    │   │   ├── estilo37general.css   colores, letras, botones, formularios
    │   │   ├── estilo37tienda.css    paginas de la tienda
    │   │   └── estilo37panel.css     panel de administracion
    │   ├── (tienda)/           paginas publicas
    │   │   ├── layout.js       ventana de edad, cabecera, carrito y pie
    │   │   ├── page.js         /           inicio (5 divisiones)
    │   │   ├── vinos/          /vinos      catalogo con filtros
    │   │   ├── catas/          /catas      linea de catas y horario
    │   │   ├── contacto/       /contacto
    │   │   └── cuenta/         /cuenta     ingresar, crear cuenta, mis pedidos
    │   └── panel/              /panel      solo administradores
    │       ├── page.js         resumen con numeros y graficos
    │       ├── vinos/          lista y formulario de vinos
    │       ├── pedidos/
    │       ├── catas/          catas y horario
    │       └── usuarios/       roles de las cuentas
    ├── acciones/               funciones que guardan datos (corren en el servidor)
    │   ├── acciones37tienda.js
    │   ├── acciones37admin.js  ingreso al panel (Ctrl+S y /admin)
    │   ├── acciones37sitio.js  calificar el proyecto
    │   └── acciones37panel.js
    ├── componentes/
    │   ├── comunes/            icono, botella, mensajes, boton de modo
    │   ├── tienda/             cabecera, pie, tarjeta de vino, filtros, caja de vinos...
    │   └── panel/              menu y formularios del panel
    └── funciones/
        ├── base37datos.js      leer y guardar datos/base.json
        ├── manejo37sesion.js   contraseñas y sesion
        ├── formato37datos.js   precios, fechas, listones
        ├── revisar37campos.js  revision de formularios
        └── script37inicio.js   modo de color y edad antes de pintar
```

## regla de nombres

Todo lo que creé lleva `37` en el medio y va en minúsculas: `precio37final`, `lista37vinos`, `tarjeta37vino`, `.caja37vinos`, `--color37sangre`.

Algunos nombres no se pueden cambiar porque los pide Next.js o React:

- los archivos `page.js` y `layout.js`
- `metadata`, `dynamic`, `params` y `searchParams`
- los componentes empiezan con mayúscula (`Tarjeta37vino`), porque React toma las etiquetas en minúscula como etiquetas de html

Los campos de los datos (`nombre`, `precio`, `stock`) son palabras simples. Si son dos palabras, también llevan 37 (`id37vino`).

## dónde cambiar cosas

| quiero cambiar | archivo |
|---|---|
| colores y letras (modo claro rosa espuma y modo oscuro) | `src/app/estilos/estilo37general.css`, parte 1 |
| colores de las tarjetas y la madera de las cajas | `src/app/estilos/estilo37tienda.css`, al inicio |
| precios de los listones | `src/funciones/formato37datos.js`, función `liston37vino` |
| textos del inicio | `src/app/(tienda)/page.js` |
| tipos de vino que cambian cada 5 segundos | `src/componentes/tienda/tipos37vino.js` |
| datos de contacto y preguntas frecuentes | `src/app/(tienda)/contacto/page.js` |
| datos de ejemplo | `datos/semilla.json` (después usa `npm run reiniciar`) |

## listones por precio

Cada tarjeta lleva un listón en el medio, según el precio de lista del vino:

| listón | precio |
|---|---|
| bronce | menos de Bs 250 |
| plata | de Bs 250 a 399 |
| oro | de Bs 400 a 599 |
| platino | desde Bs 600 |

## fotos

Las fotos reales de las botellas vienen de Unsplash (uso libre) y se cargan desde internet. Si no hay conexión, la tarjeta muestra "foto pronto". Para usar fotos propias, ponlas en `public/fotos/` y escribe la ruta (por ejemplo `/fotos/sangre-noble.jpg`) en el panel, en el campo "Foto real".

## límites

`datos/base.json` funciona en tu computadora o en un servidor propio, pero no en servicios como Vercel (ahí no se puede escribir en el disco). Para publicar en uno de esos hay que cambiar `src/funciones/base37datos.js` por una base de datos real. El resto del código queda igual.

En producción copia `.env.example` como `.env.local` y cambia `clave_secreta`.
