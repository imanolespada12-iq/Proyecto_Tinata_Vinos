"use client";
// boton de borrar que pregunta antes de hacerlo
export default function Boton37borrar({ accion37borrar, id37cosa, pregunta37texto, etiqueta37boton, children }) {
  return (
    <form
      action={accion37borrar}
      onSubmit={(evento37envio) => {
        if (!window.confirm(pregunta37texto)) evento37envio.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id37cosa} />
      <button className="boton37borrar" aria-label={etiqueta37boton} title={etiqueta37boton}>
        {children}
      </button>
    </form>
  );
}
