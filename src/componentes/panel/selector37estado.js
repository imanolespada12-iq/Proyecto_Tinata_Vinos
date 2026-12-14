"use client";
// cambia el estado del pedido apenas se elige otra opcion
// entregado y cancelado ya no se pueden cambiar
import { cambiar37estado } from "@/acciones/acciones37panel";
import { estados37pedido, estados37finales } from "@/funciones/formato37datos";

export default function Selector37estado({ datos37pedido }) {
  const es37final = estados37finales.includes(datos37pedido.estado);

  function elegir37estado(evento37cambio) {
    const estado37nuevo = evento37cambio.target.value;
    if (estado37nuevo === "Cancelado") {
      const confirma37cancelar = window.confirm(`¿Cancelar el pedido #${datos37pedido.id}? Las botellas vuelven al stock y no se puede deshacer.`);
      if (!confirma37cancelar) {
        evento37cambio.target.value = datos37pedido.estado;
        return;
      }
    }
    evento37cambio.target.form.requestSubmit();
  }

  return (
    <form action={cambiar37estado}>
      <input type="hidden" name="id" value={datos37pedido.id} />
      <select
        key={datos37pedido.estado}
        className="control37campo"
        name="estado"
        defaultValue={datos37pedido.estado}
        disabled={es37final}
        aria-label={`Estado del pedido ${datos37pedido.id}`}
        onChange={elegir37estado}
      >
        {estados37pedido.map((cada37estado) => (
          <option key={cada37estado}>{cada37estado}</option>
        ))}
      </select>
    </form>
  );
}
