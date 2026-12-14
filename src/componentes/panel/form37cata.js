"use client";
// formulario para crear o editar una cata (datos37evento = null para una nueva)
import { useActionState } from "react";
import Link from "next/link";
import { guardar37cata } from "@/acciones/acciones37panel";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import { tipos37vino } from "@/funciones/formato37datos";

const cata37vacia = { titulo: "", fecha: "", hora: "19:00", lugar: "Sala Tinta, Sucre", tipo: "Tinto", cupos: 20, precio: 0, descripcion: "" };

export default function Form37cata({ datos37evento }) {
  const [estado37form, accion37form, esta37enviando] = useActionState(guardar37cata, {});
  const valores37form = estado37form.valores || datos37evento || cata37vacia;

  return (
    <form action={accion37form} className="caja37panel form37panel">
      <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
      <input type="hidden" name="id" value={datos37evento?.id || ""} />

      <label className="campo37form">
        <span className="campo37etiqueta">Título</span>
        <input className="control37campo" name="titulo" required defaultValue={valores37form.titulo} />
      </label>
      <div className="campos37tres">
        <label className="campo37form">
          <span className="campo37etiqueta">Fecha</span>
          <input className="control37campo" name="fecha" type="date" required defaultValue={valores37form.fecha} />
        </label>
        <label className="campo37form">
          <span className="campo37etiqueta">Hora</span>
          <input className="control37campo" name="hora" type="time" required defaultValue={valores37form.hora} />
        </label>
        <label className="campo37form">
          <span className="campo37etiqueta">Tipo de vino</span>
          <select className="control37campo" name="tipo" defaultValue={valores37form.tipo}>
            {tipos37vino.map((cada37tipo) => (
              <option key={cada37tipo}>{cada37tipo}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="campo37form">
        <span className="campo37etiqueta">Lugar</span>
        <input className="control37campo" name="lugar" required defaultValue={valores37form.lugar} />
      </label>
      <div className="campos37dos">
        <label className="campo37form">
          <span className="campo37etiqueta">Cupos</span>
          <input className="control37campo" name="cupos" type="number" min={Math.max(1, datos37evento?.inscritos || 0)} required defaultValue={valores37form.cupos} />
          {datos37evento?.inscritos > 0 && <span className="ayuda37texto">Ya hay {datos37evento.inscritos} inscritos: no puede ser menos.</span>}
        </label>
        <label className="campo37form">
          <span className="campo37etiqueta">Precio (Bs, 0 = gratis)</span>
          <input className="control37campo" name="precio" type="number" min="0" required defaultValue={valores37form.precio} />
        </label>
      </div>
      <label className="campo37form">
        <span className="campo37etiqueta">Descripción breve</span>
        <textarea className="control37campo" name="descripcion" defaultValue={valores37form.descripcion} />
      </label>

      <div className="form37pie">
        <Link className="boton37base boton37linea" href="/panel/catas">
          Cancelar
        </Link>
        <button className="boton37base boton37primario" disabled={esta37enviando}>
          {datos37evento ? "Guardar cambios" : "Añadir cata"}
        </button>
      </div>
    </form>
  );
}
