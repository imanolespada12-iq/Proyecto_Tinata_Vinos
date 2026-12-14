// /panel/vinos/nuevo -> crear un vino
// /panel/vinos/3     -> editar el vino 3
import { notFound } from "next/navigation";
import Link from "next/link";
import Form37vino from "@/componentes/panel/form37vino";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";

export const metadata = { title: "Vino" };

export default async function pagina37editarvino({ params }) {
  await pedir37admin();
  const parametros37ruta = await params;
  const es37nuevo = parametros37ruta.id === "nuevo";
  const vino37encontrado = es37nuevo ? null : leer37datos().vinos.find((cada37vino) => cada37vino.id === Number(parametros37ruta.id));
  if (!es37nuevo && !vino37encontrado) notFound();

  return (
    <>
      <p className="migas37panel">
        <Link href="/panel/vinos">Vinos</Link> / {vino37encontrado ? vino37encontrado.nombre : "Nuevo"}
      </p>
      <h1 className="titulo37panel">{vino37encontrado ? "Editar vino" : "Añadir vino"}</h1>
      <Form37vino datos37producto={vino37encontrado} />
    </>
  );
}
