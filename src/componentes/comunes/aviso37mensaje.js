import Icono37svg from "./icono37svg";

// mensaje dentro de la pagina: tipo37aviso = "ok", "error" o "info"
export default function Aviso37mensaje({ tipo37aviso = "ok", children }) {
  if (!children) return null;
  return (
    <p className={`mensaje37caja mensaje37${tipo37aviso}`} role={tipo37aviso === "error" ? "alert" : "status"}>
      <Icono37svg nombre37icono={tipo37aviso === "error" ? "alerta" : "info"} />
      <span>{children}</span>
    </p>
  );
}
