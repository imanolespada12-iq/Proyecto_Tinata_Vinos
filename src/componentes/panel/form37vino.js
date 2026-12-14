"use client";
// formulario para crear o editar un vino (datos37producto = null para uno nuevo)
import { useActionState } from "react";
import Link from "next/link";
import { guardar37vino } from "@/acciones/acciones37panel";
import Aviso37mensaje from "@/componentes/comunes/aviso37mensaje";
import { tipos37vino, sensaciones37vino } from "@/funciones/formato37datos";

const vino37vacio = {
  nombre: "",
  tipo: "Tinto",
  region: "",
  uva: "",
  anio: 2024,
  precio: "",
  oferta: 0,
  stock: 0,
  nota: "",
  color: "#710919",
  sensacion: "profundo",
  imagen: "",
  descripcion: "",
  recomendado: false,
  activo: true,
};

export default function Form37vino({ datos37producto }) {
  const [estado37form, accion37form, esta37enviando] = useActionState(guardar37vino, {});

  // si hubo un error se muestran los datos que la persona escribio
  let valores37form = datos37producto || vino37vacio;
  if (estado37form.valores) {
    valores37form = {
      ...estado37form.valores,
      recomendado: estado37form.valores.recomendado === "on",
      activo: estado37form.valores.activo === "on",
    };
  }

  return (
    <form action={accion37form} className="caja37panel form37panel">
      <Aviso37mensaje tipo37aviso="error">{estado37form.error}</Aviso37mensaje>
      <input type="hidden" name="id" value={datos37producto?.id || ""} />

      <div className="campos37dos">
        <Campo37panel etiqueta37campo="Nombre">
          <input className="control37campo" name="nombre" required defaultValue={valores37form.nombre} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Tipo">
          <select className="control37campo" name="tipo" defaultValue={valores37form.tipo}>
            {tipos37vino.map((cada37tipo) => (
              <option key={cada37tipo}>{cada37tipo}</option>
            ))}
          </select>
        </Campo37panel>
        <Campo37panel etiqueta37campo="Región">
          <input className="control37campo" name="region" required placeholder="Tarija" defaultValue={valores37form.region} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Uva">
          <input className="control37campo" name="uva" required placeholder="Tannat" defaultValue={valores37form.uva} />
        </Campo37panel>
      </div>

      <div className="campos37tres">
        <Campo37panel etiqueta37campo="Precio (Bs)">
          <input className="control37campo" name="precio" type="number" min="1" step="1" required defaultValue={valores37form.precio} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Oferta (%)" ayuda37campo="0 = sin oferta">
          <input className="control37campo" name="oferta" type="number" min="0" max="90" step="1" required defaultValue={valores37form.oferta} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Stock (botellas)">
          <input className="control37campo" name="stock" type="number" min="0" step="1" required defaultValue={valores37form.stock} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Añada">
          <input className="control37campo" name="anio" type="number" min="1950" max={new Date().getFullYear()} required defaultValue={valores37form.anio} />
        </Campo37panel>
        <Campo37panel etiqueta37campo="Sensación">
          <select className="control37campo" name="sensacion" defaultValue={valores37form.sensacion}>
            {sensaciones37vino.map((cada37sensacion) => (
              <option key={cada37sensacion} value={cada37sensacion}>
                {cada37sensacion[0].toUpperCase() + cada37sensacion.slice(1)}
              </option>
            ))}
          </select>
        </Campo37panel>
        <Campo37panel etiqueta37campo="Color del vino">
          <input className="control37campo" name="color" type="color" defaultValue={valores37form.color} />
        </Campo37panel>
      </div>

      <Campo37panel etiqueta37campo="Nota de color">
        <input className="control37campo" name="nota" placeholder="Granate profundo" defaultValue={valores37form.nota} />
      </Campo37panel>
      <Campo37panel etiqueta37campo="Foto real (enlace)" ayuda37campo="Un enlace https:// o una ruta dentro de /public, por ejemplo /fotos/sangre-noble.jpg">
        <input className="control37campo" name="imagen" defaultValue={valores37form.imagen} />
      </Campo37panel>
      <Campo37panel etiqueta37campo="Descripción corta">
        <textarea className="control37campo" name="descripcion" defaultValue={valores37form.descripcion} />
      </Campo37panel>

      <label className="casilla37form">
        <input type="checkbox" name="recomendado" defaultChecked={valores37form.recomendado} />
        <span>Recomendado (sale con estrella y en el filtro Recomendados)</span>
      </label>
      <label className="casilla37form">
        <input type="checkbox" name="activo" defaultChecked={valores37form.activo} />
        <span>Mostrar en la tienda</span>
      </label>

      <div className="form37pie">
        <Link className="boton37base boton37linea" href="/panel/vinos">
          Cancelar
        </Link>
        <button className="boton37base boton37primario" disabled={esta37enviando}>
          {datos37producto ? "Guardar cambios" : "Añadir vino"}
        </button>
      </div>
    </form>
  );
}

function Campo37panel({ etiqueta37campo, ayuda37campo, children }) {
  return (
    <label className="campo37form">
      <span className="campo37etiqueta">{etiqueta37campo}</span>
      {children}
      {ayuda37campo && <span className="ayuda37texto">{ayuda37campo}</span>}
    </label>
  );
}
