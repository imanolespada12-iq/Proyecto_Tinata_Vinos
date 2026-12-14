"use client";
// cambia el rol de una cuenta (usuario o administrador) apenas se elige
import { cambiar37rol } from "@/acciones/acciones37panel";

export default function Selector37rol({ datos37usuario, es37yo }) {
  return (
    <form action={cambiar37rol}>
      <input type="hidden" name="id" value={datos37usuario.id} />
      <select
        key={datos37usuario.rol}
        className="control37campo"
        name="rol"
        defaultValue={datos37usuario.rol}
        disabled={es37yo}
        aria-label={`Rol de ${datos37usuario.nombre}`}
        onChange={(evento37cambio) => evento37cambio.target.form.requestSubmit()}
      >
        <option value="usuario">Usuario</option>
        <option value="administrador">Administrador</option>
      </select>
    </form>
  );
}
