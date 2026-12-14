// usuarios: lista de cuentas y su rol
// desde aqui un administrador puede dar o quitar el rol de administrador a otra cuenta
import Selector37rol from "@/componentes/panel/selector37rol";
import { leer37datos } from "@/funciones/base37datos";
import { pedir37admin } from "@/funciones/manejo37sesion";
import { precio37bs } from "@/funciones/formato37datos";

export const metadata = { title: "Usuarios" };

export default async function pagina37usuarios() {
  const admin37actual = await pedir37admin();
  const todos37datos = leer37datos();

  // cuantos pedidos y cuanto gasto cada cuenta
  const cuentas37lista = todos37datos.usuarios.map((cada37usuario) => {
    const pedidos37cuenta = todos37datos.pedidos.filter((cada37pedido) => cada37pedido.id37usuario === cada37usuario.id && cada37pedido.estado !== "Cancelado");
    // la clave (hash) no se copia: no debe llegar al navegador
    return {
      id: cada37usuario.id,
      nombre: cada37usuario.nombre,
      correo: cada37usuario.correo,
      rol: cada37usuario.rol,
      pedidos: pedidos37cuenta.length,
      gastado: pedidos37cuenta.reduce((suma37total, cada37pedido) => suma37total + cada37pedido.total, 0),
    };
  });

  return (
    <>
      <h1 className="titulo37panel">Usuarios</h1>
      <p className="texto37suave">
        Los clientes entran por «Ingresar». Los administradores entran con Ctrl+S o en /admin y no pueden entrar como clientes. Nadie puede quitarse su propio rol de administrador.
      </p>

      <div className="caja37panel caja37tabla">
        <div className="tabla37envoltura">
          <table className="tabla37panel">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Pedidos</th>
                <th>Total comprado</th>
                <th>Rol</th>
              </tr>
            </thead>
            <tbody>
              {cuentas37lista.map((cada37cuenta) => (
                <tr key={cada37cuenta.id}>
                  <td>
                    <strong>{cada37cuenta.nombre}</strong>
                    {cada37cuenta.id === admin37actual.id && <small>Tu cuenta</small>}
                  </td>
                  <td>{cada37cuenta.correo}</td>
                  <td>{cada37cuenta.pedidos}</td>
                  <td>{precio37bs(cada37cuenta.gastado)}</td>
                  <td>
                    <Selector37rol datos37usuario={cada37cuenta} es37yo={cada37cuenta.id === admin37actual.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
