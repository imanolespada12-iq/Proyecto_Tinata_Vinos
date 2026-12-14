// plantilla de la tienda: ventana de edad, contador de visitas, barra de administrador, calificacion,
// cabecera, carrito, pie y atajo oculto del panel (Ctrl+S)
import "../estilos/estilo37tienda.css";
import Carrito37compras from "@/componentes/tienda/carrito37compras";
import Puerta37edad from "@/componentes/tienda/puerta37edad";
import Cabecera37tienda from "@/componentes/tienda/cabecera37tienda";
import Pie37tienda from "@/componentes/tienda/pie37tienda";
import Atajo37admin from "@/componentes/tienda/atajo37admin";
import Barra37admin from "@/componentes/tienda/barra37admin";
import Calificar37proyecto from "@/componentes/tienda/calificar37proyecto";
import Registro37visita from "@/componentes/tienda/registro37visita";
import { leer37datos } from "@/funciones/base37datos";
import { usuario37actual, admin37actual, visitante37id } from "@/funciones/manejo37sesion";
import { calificacion37previa, resumen37visitas, aspectos37calificar } from "@/funciones/registro37sitio";
import { primer37nombre, precio37final } from "@/funciones/formato37datos";

export default async function plantilla37tienda({ children }) {
  const persona37actual = await usuario37actual();
  const persona37admin = await admin37actual();
  const id37visitante = await visitante37id();
  const [previa37calificacion, visitas37sitio] = await Promise.all([
    calificacion37previa(id37visitante, persona37actual?.id),
    resumen37visitas(),
  ]);

  // el carrito solo necesita estos datos de los vinos a la venta
  const vinos37venta = leer37datos()
    .vinos.filter((cada37vino) => cada37vino.activo)
    .map((cada37vino) => ({
      id: cada37vino.id,
      nombre: cada37vino.nombre,
      precio: precio37final(cada37vino),
      stock: cada37vino.stock,
      color: cada37vino.color,
    }));

  return (
    <Carrito37compras vinos37venta={vinos37venta}>
      <Puerta37edad />
      <Registro37visita />
      {persona37admin && <Barra37admin nombre37admin={persona37admin.nombre} />}
      <Calificar37proyecto previa37calificacion={previa37calificacion} nombre37sugerido={persona37actual?.nombre || ""} aspectos37lista={aspectos37calificar} />
      <a className="saltar37contenido" href="#contenido">
        Saltar al contenido
      </a>
      {/* este contenedor empieza debajo de las barras de arriba: asi la cabecera de la portada queda bien ubicada */}
      <div className="cuerpo37tienda">
        <Cabecera37tienda
          nombre37persona={persona37actual ? primer37nombre(persona37actual.nombre) : null}
        />
        <Atajo37admin ya37admin={Boolean(persona37admin)} />
        <main id="contenido">{children}</main>
      </div>
      <Pie37tienda visitantes37total={visitas37sitio.unicos} />
    </Carrito37compras>
  );
}
