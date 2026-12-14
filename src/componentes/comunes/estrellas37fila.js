// fila de 5 estrellas (solo se muestra, no se toca)
export default function Estrellas37fila({ valor37estrellas, tamano37clase = "" }) {
  return (
    <span className={`estrellas37fila ${tamano37clase}`} role="img" aria-label={`${valor37estrellas} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((numero37estrella) => (
        <span key={numero37estrella} className={numero37estrella <= valor37estrellas ? "estrella37llena" : "estrella37vacia"} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
