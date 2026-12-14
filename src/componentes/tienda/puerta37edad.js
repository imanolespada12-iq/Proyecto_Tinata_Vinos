"use client";
// ventana de bloqueo al entrar: pregunta si la persona es mayor de 18 años
// si responde que si, se guarda en el navegador y no vuelve a salir
// (el script del <head> la oculta antes de pintar si ya habia respondido)
import { useState } from "react";
import { clave37edad } from "@/funciones/script37inicio";

export default function Puerta37edad() {
  const [dijo37no, poner37no] = useState(false);

  function responder37si() {
    try {
      localStorage.setItem(clave37edad, "si");
    } catch (e) {
      // si no se puede guardar, igual se deja pasar en esta visita
    }
    document.documentElement.setAttribute("data-edad37ok", "si");
  }

  return (
    <div className="puerta37edad" role="dialog" aria-modal="true" aria-labelledby="titulo37edad">
      <div className="puerta37caja">
        <p className="marca37logo">
          tinta<span>.</span>
        </p>

        {dijo37no ? (
          <>
            <h2 id="titulo37edad">Solo para mayores de 18 años.</h2>
            <p>No podemos vender vino a menores de edad.</p>
            <button type="button" className="boton37base boton37linea" onClick={() => poner37no(false)}>
              Me equivoqué
            </button>
          </>
        ) : (
          <>
            <h2 id="titulo37edad">¿Eres mayor de 18 años?</h2>
            <p>Necesitamos confirmar tu edad para entrar.</p>
            <div className="puerta37botones">
              <button type="button" className="boton37base boton37primario" onClick={responder37si}>
                Sí, soy mayor de edad
              </button>
              <button type="button" className="boton37base boton37linea" onClick={() => poner37no(true)}>
                No
              </button>
            </div>
            <p className="puerta37nota">Al entrar aceptas consumir alcohol con moderación.</p>
          </>
        )}
      </div>
    </div>
  );
}
