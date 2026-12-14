"use client";
// horario de atencion de la tienda (lo que se ve en la pagina de catas)
import { useActionState } from "react";
import { guardar37horario } from "@/acciones/acciones37panel";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";

export default function Form37horario({ lista37horarios }) {
  const [estado37form, accion37form, esta37enviando] = useActionState(guardar37horario, {});
  const valores37form = estado37form.valores; // si hubo error, lo que escribio la persona

  return (
    <form action={accion37form}>
      <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
      {estado37form.ok && <Aviso37mensaje tipo37aviso="ok">Horario guardado.</Aviso37mensaje>}
      <div className="tabla37envoltura">
        <table className="tabla37panel horario37panel">
          <thead>
            <tr>
              <th>Día</th>
              <th>Abre</th>
              <th>Cierra</th>
              <th>Cerrado</th>
            </tr>
          </thead>
          <tbody>
            {lista37horarios.map((cada37dia, numero37dia) => (
              <tr key={cada37dia.dia}>
                <td>{cada37dia.dia}</td>
                <td>
                  <input
                    type="time"
                    className="control37campo"
                    name={`abre-${numero37dia}`}
                    defaultValue={valores37form ? valores37form[`abre-${numero37dia}`] : cada37dia.abre}
                    aria-label={`Abre el ${cada37dia.dia}`}
                  />
                </td>
                <td>
                  <input
                    type="time"
                    className="control37campo"
                    name={`cierra-${numero37dia}`}
                    defaultValue={valores37form ? valores37form[`cierra-${numero37dia}`] : cada37dia.cierra}
                    aria-label={`Cierra el ${cada37dia.dia}`}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    className="interruptor37panel"
                    name={`cerrado-${numero37dia}`}
                    defaultChecked={valores37form ? valores37form[`cerrado-${numero37dia}`] === "on" : cada37dia.cerrado}
                    aria-label={`Cerrado el ${cada37dia.dia}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="boton37base boton37primario horario37guardar" disabled={esta37enviando}>
        Guardar horario
      </button>
    </form>
  );
}
