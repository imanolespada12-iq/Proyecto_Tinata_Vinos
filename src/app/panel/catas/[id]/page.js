// /panel/catas/nueva -> crear una cata
// /panel/catas/2     -> editar la cata 2
import { notFound } from "next/navigation";
import Link from "next/link";
import Form37cata from "@/componentes/panel/form37cata";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";

export const metadata = { title: "Cata" };

export default async function pagina37editarcata({ params }) {
  await pedir37admin();
  const parametros37ruta = await params;
  const es37nueva = parametros37ruta.id === "nueva";
  const cata37encontrada = es37nueva ? null : leer37datos().catas.find((cada37cata) => cada37cata.id === Number(parametros37ruta.id));
  if (!es37nueva && !cata37encontrada) notFound();

  return (
    <>
      <p className="migas37panel">
        <Link href="/panel/catas">Catas</Link> / {cata37encontrada ? cata37encontrada.titulo : "Nueva"}
      </p>
      <h1 className="titulo37panel">{cata37encontrada ? "Editar cata" : "Añadir cata"}</h1>
      <Form37cata datos37evento={cata37encontrada} />
    </>
  );
}
