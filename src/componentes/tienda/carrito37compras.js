"use client";
// carrito ("tu selección")
// - en el navegador solo se guardan ids y cantidades (localStorage)
// - nombres, precios y stock vienen del servidor (vinos37venta)
// - al finalizar, el servidor vuelve a calcular todo con comprar37carrito()
import { createContext, useContext, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";
import { comprar37carrito } from "@/acciones/acciones37tienda";
import { precio37bs } from "@/funciones/formato37datos";

const clave37carrito = "tinta37carrito";
const contexto37carrito = createContext(null);

export function usar37carrito() {
  return useContext(contexto37carrito);
}

export default function Carrito37compras({ vinos37venta, children }) {
  const [lista37items, poner37items] = useState([]); // [{ id, cantidad }]
  const [esta37abierto, poner37abierto] = useState(false);
  const [texto37aviso, poner37aviso] = useState("");
  const [texto37error, poner37error] = useState("");
  const [esta37enviando, iniciar37envio] = useTransition();
  const ruta37router = useRouter();
  const ruta37actual = usePathname();

  // cargar lo guardado en el navegador
  useEffect(() => {
    try {
      poner37items(JSON.parse(localStorage.getItem(clave37carrito)) || []);
    } catch (e) {
      // carrito vacio
    }
  }, []);

  // el aviso se oculta solo despues de unos segundos
  useEffect(() => {
    if (!texto37aviso) return;
    const reloj37aviso = setTimeout(() => poner37aviso(""), 2600);
    return () => clearTimeout(reloj37aviso);
  }, [texto37aviso]);

  // cerrar con la tecla escape
  useEffect(() => {
    if (!esta37abierto) return;
    function tecla37escape(evento37tecla) {
      if (evento37tecla.key === "Escape") poner37abierto(false);
    }
    document.addEventListener("keydown", tecla37escape);
    return () => document.removeEventListener("keydown", tecla37escape);
  }, [esta37abierto]);

  function guardar37items(items37nuevos) {
    poner37items(items37nuevos);
    poner37error("");
    try {
      localStorage.setItem(clave37carrito, JSON.stringify(items37nuevos));
    } catch (e) {
      // sin almacenamiento
    }
  }

  function buscar37vino(id37vino) {
    return vinos37venta.find((cada37vino) => cada37vino.id === id37vino);
  }

  // solo cuentan los vinos que siguen a la venta
  const lineas37carrito = lista37items
    .map((cada37item) => ({ ...cada37item, vino: buscar37vino(cada37item.id) }))
    .filter((cada37linea) => cada37linea.vino);
  const total37pagar = lineas37carrito.reduce((suma37total, cada37linea) => suma37total + cada37linea.vino.precio * cada37linea.cantidad, 0);
  const cantidad37total = lineas37carrito.reduce((suma37total, cada37linea) => suma37total + cada37linea.cantidad, 0);

  // suma o resta botellas sin pasar el stock
  function cambiar37cantidad(id37vino, cambio37cantidad, mostrar37aviso = false) {
    const vino37buscado = buscar37vino(id37vino);
    if (!vino37buscado) return;
    const cantidad37antes = lista37items.find((cada37item) => cada37item.id === id37vino)?.cantidad || 0;
    let cantidad37nueva = cantidad37antes + cambio37cantidad;

    if (cambio37cantidad > 0 && cantidad37nueva > vino37buscado.stock) {
      if (vino37buscado.stock === 0) return poner37aviso("Este vino está agotado");
      cantidad37nueva = vino37buscado.stock;
      poner37aviso(`Solo quedan ${vino37buscado.stock} botellas de ${vino37buscado.nombre}`);
    } else if (mostrar37aviso) {
      poner37aviso(`${cambio37cantidad} × ${vino37buscado.nombre} en tu selección`);
    }

    if (cantidad37nueva <= 0) {
      guardar37items(lista37items.filter((cada37item) => cada37item.id !== id37vino));
    } else if (cantidad37antes === 0) {
      guardar37items([...lista37items, { id: id37vino, cantidad: cantidad37nueva }]);
    } else {
      guardar37items(lista37items.map((cada37item) => (cada37item.id === id37vino ? { ...cada37item, cantidad: cantidad37nueva } : cada37item)));
    }
  }

  function finalizar37compra() {
    iniciar37envio(async () => {
      const respuesta37compra = await comprar37carrito(lineas37carrito.map((cada37linea) => ({ id: cada37linea.id, cantidad: cada37linea.cantidad })));
      if (respuesta37compra.necesita37cuenta) {
        poner37abierto(false);
        ruta37router.push(`/cuenta?volver=${encodeURIComponent(ruta37actual)}&motivo=compra`);
        return;
      }
      if (respuesta37compra.error) {
        poner37error(respuesta37compra.error);
        return;
      }
      guardar37items([]);
      poner37abierto(false);
      ruta37router.push(`/cuenta?pedido=${respuesta37compra.id37pedido}`);
    });
  }

  const valor37contexto = {
    cantidad37total,
    agregar37vino: (id37vino, cantidad37elegida = 1) => cambiar37cantidad(id37vino, cantidad37elegida, true),
    abrir37carrito: () => poner37abierto(true),
  };

  return (
    <contexto37carrito.Provider value={valor37contexto}>
      {children}

      <div className={`velo37fondo ${esta37abierto ? "esta37visible" : ""}`} onClick={() => poner37abierto(false)} />
      <aside className={`cajon37carrito ${esta37abierto ? "esta37abierto" : ""}`} role="dialog" aria-modal="true" aria-labelledby="titulo37carrito" aria-hidden={!esta37abierto}>
        <div className="cajon37cabecera">
          <h2 id="titulo37carrito">Tu selección</h2>
          <button type="button" className="boton37cerrar" onClick={() => poner37abierto(false)} aria-label="Cerrar">
            <Icono37svg nombre37icono="cerrar" />
          </button>
        </div>

        <div className="cajon37cuerpo">
          {lineas37carrito.length === 0 ? (
            <div className="vacio37caja">
              Tu selección está vacía.
              <br />
              <Link className="boton37base boton37linea boton37chico" href="/vinos" onClick={() => poner37abierto(false)}>
                Ver vinos
              </Link>
            </div>
          ) : (
            lineas37carrito.map((cada37linea) => (
              <div className="item37carrito" key={cada37linea.id}>
                <div className="item37muestra">
                  <Botella37svg color37vino={cada37linea.vino.color} />
                </div>
                <div className="item37datos">
                  <strong>{cada37linea.vino.nombre}</strong>
                  <small>{precio37bs(cada37linea.vino.precio)} cada una</small>
                </div>
                <div className="cantidad37control">
                  <button type="button" onClick={() => cambiar37cantidad(cada37linea.id, -1)} aria-label={`Quitar una botella de ${cada37linea.vino.nombre}`}>
                    <Icono37svg nombre37icono="menos" />
                  </button>
                  <span>{cada37linea.cantidad}</span>
                  <button type="button" onClick={() => cambiar37cantidad(cada37linea.id, 1)} aria-label={`Añadir una botella de ${cada37linea.vino.nombre}`}>
                    <Icono37svg nombre37icono="mas" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cajon37pie">
          {texto37error && (
            <p className="error37carrito" role="alert">
              {texto37error}
            </p>
          )}
          <div className="cajon37total">
            <span>Total</span>
            <strong>{precio37bs(total37pagar)}</strong>
          </div>
          <button type="button" className="boton37base boton37primario boton37bloque" onClick={finalizar37compra} disabled={!lineas37carrito.length || esta37enviando}>
            {esta37enviando ? "Procesando…" : "Finalizar compra"}
          </button>
        </div>
      </aside>

      <div className={`aviso37flotante ${texto37aviso ? "esta37visible" : ""}`} role="status" aria-live="polite">
        {texto37aviso}
      </div>
    </contexto37carrito.Provider>
  );
}

// boton "añadir" sencillo (se usa en ofertas y recomendaciones)
export function Boton37agregar({ datos37vino, cantidad37elegida = 1, clase37boton = "boton37base boton37primario boton37chico", texto37boton = "Añadir" }) {
  const { agregar37vino } = usar37carrito();
  const esta37agotado = datos37vino.stock <= 0;
  return (
    <button
      type="button"
      className={clase37boton}
      onClick={() => agregar37vino(datos37vino.id, cantidad37elegida)}
      disabled={esta37agotado}
      aria-label={esta37agotado ? `${datos37vino.nombre} agotado` : `Añadir ${datos37vino.nombre} a tu selección`}
    >
      <Icono37svg nombre37icono="bolsa-mas" />
      {esta37agotado ? "Agotado" : texto37boton}
    </button>
  );
}
