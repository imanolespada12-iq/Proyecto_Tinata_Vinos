// /admin: ingreso al modo administrador desde el celular (en computadora tambien sirve Ctrl+S)
// si ya hay sesion de administrador, lleva directo al panel
import { redirect } from "next/navigation";
import Form37admin from "@/componentes/tienda/form37admin";
import { admin37actual } from "@/funciones/manejo37sesion";

export const metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default async function pagina37admin() {
  if (await admin37actual()) redirect("/panel");

  return (
    <section className="admin37pagina">
      <div className="admin37caja admin37cajapagina">
        <h1>Administración</h1>
        <p className="texto37suave">Solo para administradores de la tienda.</p>
        <Form37admin />
      </div>
    </section>
  );
}
