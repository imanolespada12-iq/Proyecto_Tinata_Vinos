"use client";
// barra pequeña al inicio de la pagina principal para calificar el proyecto
// - se toca una estrella y se abre una ventana con nombre, aspectos y comentario
// - cada visitante califica una sola vez (el servidor lo revisa); despues solo se ve su calificacion
import { useActionState, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { calificar37proyecto } from "@/acciones/acciones37sitio";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import Estrellas37fila from "@/componentes/comunes/estrellas37fila";

const textos37estrella = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"];

export default function Calificar37proyecto({ previa37calificacion, nombre37sugerido, aspectos37lista }) {
  const ruta37actual = usePathname();
  const [esta37abierta, poner37abierta] = useState(false);
  const [estrellas37elegidas, poner37elegidas] = useState(0);
  const [estrella37encima, poner37encima] = useState(0);
  const [letras37comentario, poner37letras] = useState(0);
  const [estado37form, accion37form, esta37enviando] = useActionState(calificar37proyecto, {});

  // la calificacion de esta persona: la que ya tenia o la que acaba de enviar
  const calificacion37hecha = estado37form.ok ? { estrellas: estado37form.estrellas, nombre: estado37form.nombre } : previa37calificacion;

  useEffect(() => {
    if (estado37form.ok) poner37abierta(false);
  }, [estado37form]);

  useEffect(() => {
    function al37teclear(evento37) {
      if (evento37.key === "Escape") poner37abierta(false);
    }
    window.addEventListener("keydown", al37teclear);
    return () => window.removeEventListener("keydown", al37teclear);
  }, []);

  if (ruta37actual !== "/") return null;

  function abrir37con(numero37estrellas) {
    poner37elegidas(numero37estrellas);
    poner37abierta(true);
  }

  const estrellas37mostradas = estrella37encima || estrellas37elegidas;

  return (
    <>
      <div className="calificar37barra" role="region" aria-label="Calificar el proyecto">
        <div className="contenedor37ancho calificar37fila">
          {calificacion37hecha ? (
            <>
              <span>
                Gracias por calificar{calificacion37hecha.nombre ? `, ${calificacion37hecha.nombre.split(" ")[0]}` : ""}
              </span>
              <Estrellas37fila valor37estrellas={calificacion37hecha.estrellas} />
            </>
          ) : (
            <>
              <span>¿Qué te parece este proyecto?</span>
              <span className="calificar37estrellas" role="group" aria-label="Elige tu calificación" onMouseLeave={() => poner37encima(0)}>
                {[1, 2, 3, 4, 5].map((numero37estrella) => (
                  <button
                    key={numero37estrella}
                    type="button"
                    className={numero37estrella <= estrella37encima ? "calificar37encima" : ""}
                    onMouseEnter={() => poner37encima(numero37estrella)}
                    onFocus={() => poner37encima(numero37estrella)}
                    onBlur={() => poner37encima(0)}
                    onClick={() => abrir37con(numero37estrella)}
                    aria-label={`${numero37estrella} ${numero37estrella === 1 ? "estrella" : "estrellas"}`}
                  >
                    ★
                  </button>
                ))}
              </span>
              <small className="calificar37nota ocultar37movil">Califica una sola vez</small>
            </>
          )}
        </div>
      </div>

      {esta37abierta && !calificacion37hecha && (
        <div className="calificar37fondo" onMouseDown={(evento37) => evento37.target === evento37.currentTarget && poner37abierta(false)}>
          <div className="calificar37caja" role="dialog" aria-modal="true" aria-labelledby="titulo37calificar">
            <h2 id="titulo37calificar">Califica el proyecto</h2>
            <p className="texto37suave">Solo puedes calificar una vez.</p>

            <form action={accion37form}>
              <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
              <input type="hidden" name="estrellas" value={estrellas37elegidas} />

              <div className="calificar37grande" role="group" aria-label="Estrellas">
                {[1, 2, 3, 4, 5].map((numero37estrella) => (
                  <button
                    key={numero37estrella}
                    type="button"
                    className={numero37estrella <= estrellas37mostradas ? "calificar37encima" : ""}
                    onMouseEnter={() => poner37encima(numero37estrella)}
                    onMouseLeave={() => poner37encima(0)}
                    onClick={() => poner37elegidas(numero37estrella)}
                    aria-pressed={numero37estrella === estrellas37elegidas}
                    aria-label={`${numero37estrella} ${numero37estrella === 1 ? "estrella" : "estrellas"}`}
                  >
                    ★
                  </button>
                ))}
                <span className="calificar37texto">{textos37estrella[estrellas37mostradas] || "Elige una calificación"}</span>
              </div>

              <label className="campo37form">
                <span className="campo37etiqueta">Tu nombre</span>
                <input className="control37campo" name="nombre" required minLength={2} maxLength={40} defaultValue={estado37form.nombre || nombre37sugerido || ""} autoComplete="name" />
              </label>

              <fieldset className="calificar37aspectos">
                <legend className="campo37etiqueta">¿Qué te gustó? (opcional)</legend>
                {aspectos37lista.map((cada37aspecto) => (
                  <label key={cada37aspecto} className="calificar37chip">
                    <input type="checkbox" name="aspectos" value={cada37aspecto} />
                    <span>{cada37aspecto}</span>
                  </label>
                ))}
              </fieldset>

              <label className="campo37form">
                <span className="campo37etiqueta">Comentario (opcional)</span>
                <textarea className="control37campo" name="comentario" rows={3} maxLength={500} onChange={(evento37) => poner37letras(evento37.target.value.length)} />
                <small className="texto37suave">{letras37comentario} / 500</small>
              </label>

              {/* campo trampa para robots: las personas no lo ven */}
              <input className="calificar37trampa" type="text" name="sitio_web" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <button className="boton37base boton37primario boton37bloque" disabled={esta37enviando || !estrellas37elegidas}>
                {esta37enviando ? "Enviando…" : "Enviar calificación"}
              </button>
              <button type="button" className="boton37base boton37linea boton37bloque" onClick={() => poner37abierta(false)}>
                Ahora no
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
