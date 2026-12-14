// catalogo de vinos con filtros
// los filtros llegan en la direccion: ?q=&tipo=&recomendados=si&ofertas=si&max=&orden=
// y se aplican aqui en el servidor
import Link from "next/link";
import Tarjeta37vino from "@/componentes/tienda/tarjeta37vino";
import Filtros37vinos from "@/componentes/tienda/filtros37vinos";
import { leer37datos } from "@/funciones/base37datos";
import { precio37bs, precio37final, ventas37vino, plural37tipo } from "@/funciones/formato37datos";

export const metadata = { title: "Vinos" };

export default async function pagina37vinos({ searchParams }) {
  const parametros37url = await searchParams;
  const todos37datos = leer37datos();
  const ventas37cuenta = ventas37vino(todos37datos.pedidos);
  const vinos37activos = todos37datos.vinos.filter((cada37vino) => cada37vino.activo);

  // limites de la linea de precio (redondeados a 10)
  const precios37todos = vinos37activos.map((cada37vino) => precio37final(cada37vino));
  const precio37minimo = Math.floor(Math.min(...precios37todos) / 10) * 10;
  const precio37maximo = Math.ceil(Math.max(...precios37todos) / 10) * 10;

  // leer los filtros de la direccion
  const tipos37marcados = [].concat(parametros37url.tipo || []);
  const filtros37actuales = {
    q: String(parametros37url.q || "").trim(),
    tipos: tipos37marcados,
    recomendados: parametros37url.recomendados === "si",
    ofertas: parametros37url.ofertas === "si",
    max: Number(parametros37url.max) || 0,
    orden: parametros37url.orden === "menor" || parametros37url.orden === "mayor" ? parametros37url.orden : "",
  };
  const busqueda37texto = filtros37actuales.q.toLowerCase();

  // aplicar los filtros uno por uno
  let vinos37mostrados = vinos37activos;
  if (busqueda37texto) {
    vinos37mostrados = vinos37mostrados.filter((cada37vino) =>
      `${cada37vino.nombre} ${cada37vino.tipo} ${cada37vino.uva} ${cada37vino.region}`.toLowerCase().includes(busqueda37texto)
    );
  }
  if (filtros37actuales.tipos.length) {
    vinos37mostrados = vinos37mostrados.filter((cada37vino) => filtros37actuales.tipos.includes(cada37vino.tipo));
  }
  if (filtros37actuales.recomendados) {
    vinos37mostrados = vinos37mostrados.filter((cada37vino) => cada37vino.recomendado);
  }
  if (filtros37actuales.ofertas) {
    vinos37mostrados = vinos37mostrados.filter((cada37vino) => cada37vino.oferta > 0);
  }
  if (filtros37actuales.max) {
    vinos37mostrados = vinos37mostrados.filter((cada37vino) => precio37final(cada37vino) <= filtros37actuales.max);
  }

  // ordenar
  if (filtros37actuales.orden === "menor") {
    vinos37mostrados = [...vinos37mostrados].sort((vino37a, vino37b) => precio37final(vino37a) - precio37final(vino37b));
  } else if (filtros37actuales.orden === "mayor") {
    vinos37mostrados = [...vinos37mostrados].sort((vino37a, vino37b) => precio37final(vino37b) - precio37final(vino37a));
  } else {
    vinos37mostrados = [...vinos37mostrados].sort((vino37a, vino37b) => (ventas37cuenta[vino37b.id] || 0) - (ventas37cuenta[vino37a.id] || 0));
  }

  // resumen de lo que esta aplicado
  const resumen37filtros = [];
  if (filtros37actuales.q) resumen37filtros.push(`“${filtros37actuales.q}”`);
  filtros37actuales.tipos.forEach((cada37tipo) => resumen37filtros.push(plural37tipo[cada37tipo] || cada37tipo));
  if (filtros37actuales.recomendados) resumen37filtros.push("Recomendados");
  if (filtros37actuales.ofertas) resumen37filtros.push("Ofertas de hoy");
  if (filtros37actuales.max && filtros37actuales.max < precio37maximo) resumen37filtros.push(`Hasta ${precio37bs(filtros37actuales.max)}`);
  if (filtros37actuales.orden === "menor") resumen37filtros.push("Precio de menor a mayor");
  if (filtros37actuales.orden === "mayor") resumen37filtros.push("Precio de mayor a menor");

  return (
    <>
      <section className="cabecera37pagina">
        <div className="contenedor37ancho">
          <ol className="migas37ruta" aria-label="Ruta de navegación">
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-current="page">Vinos</li>
          </ol>
          <h1>Nuestros vinos</h1>
          <p className="texto37suave">Tintos, blancos, rosados y espumantes. Marca lo que buscas y pulsa aplicar.</p>
        </div>
      </section>

      <section className="contenedor37ancho catalogo37vinos" aria-label="Catálogo">
        <Filtros37vinos key={JSON.stringify(filtros37actuales)} filtros37actuales={filtros37actuales} precio37minimo={precio37minimo} precio37maximo={precio37maximo} />

        <div>
          <div className="resultado37fila" aria-live="polite">
            <p>
              <strong>
                {vinos37mostrados.length} {vinos37mostrados.length === 1 ? "vino" : "vinos"}
              </strong>
              {resumen37filtros.length > 0 && <span className="texto37suave"> con: {resumen37filtros.join(", ")}</span>}
            </p>
            {resumen37filtros.length > 0 && (
              <Link className="boton37base boton37linea boton37chico" href="/vinos">
                Quitar filtros
              </Link>
            )}
          </div>

          {vinos37mostrados.length ? (
            <div className="rejilla37vinos rejilla37catalogo">
              {vinos37mostrados.map((cada37vino) => (
                <Tarjeta37vino key={cada37vino.id} datos37vino={cada37vino} />
              ))}
            </div>
          ) : (
            <div className="vacio37caja">
              No hay vinos con esa combinación. Prueba subir el precio máximo o quitar un filtro.
              <br />
              <Link className="boton37base boton37linea boton37chico" href="/vinos">
                Ver todos los vinos
              </Link>
            </div>
          )}

          <p className="liston37explica texto37suave">
            <span className="liston37muestra liston37bronce" /> Bronce, menos de Bs 250
            <span className="liston37muestra liston37plata" /> Plata, de Bs 250 a 399
            <span className="liston37muestra liston37oro" /> Oro, de Bs 400 a 599
            <span className="liston37muestra liston37platino" /> Platino, desde Bs 600
          </p>
        </div>
      </section>
    </>
  );
}
