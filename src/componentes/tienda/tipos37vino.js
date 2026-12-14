"use client";
// tercera division del inicio: los tipos de vino van cambiando cada 5 segundos
import { useEffect, useState } from "react";
import Link from "next/link";
import Icono37svg from "@/componentes/comunes/icono37svg";
import Botella37svg from "@/componentes/comunes/botella37svg";

const lista37tipos = [
  {
    tipo: "Tinto",
    color: "#6c0716",
    fondo: "#4d0713",
    texto: "Se hace con uvas oscuras fermentadas con su piel. Eso le da color, cuerpo y taninos.",
    temperatura: "16 a 18 °C",
    comida: "Carnes rojas, guisos y quesos curados",
    escala: ["#dd7b79", "#bd3748", "#8c152c", "#610718", "#31030c"],
    etiquetas: ["Rubí", "Granate", "Teja"],
  },
  {
    tipo: "Blanco",
    color: "#d8c77b",
    fondo: "#3b3618",
    texto: "Se hace sin la piel de la uva, por eso es claro. Es fresco y con buen aroma.",
    temperatura: "8 a 10 °C",
    comida: "Pescados, mariscos y ensaladas",
    escala: ["#f2f0c8", "#ebe0a0", "#e2cc72", "#d4ab4a", "#b8862c"],
    etiquetas: ["Pálido", "Dorado", "Ámbar"],
  },
  {
    tipo: "Rosado",
    color: "#e39a94",
    fondo: "#5a1f2b",
    texto: "Se hace con uva tinta, pero la piel queda pocas horas en el jugo. Por eso es rosado.",
    temperatura: "8 a 10 °C",
    comida: "Comida picante, pastas y tardes de calor",
    escala: ["#f6d5d0", "#efb3ad", "#e39a94", "#d9707f", "#b94a5c"],
    etiquetas: ["Piel de cebolla", "Salmón", "Frambuesa"],
  },
  {
    tipo: "Espumante",
    color: "#e8d690",
    fondo: "#4a2a38",
    texto: "Tiene una segunda fermentación que crea las burbujas. Se toma para brindar.",
    temperatura: "6 a 8 °C",
    comida: "Aperitivos, postres y brindis",
    escala: ["#f5f0d0", "#ece2a8", "#e8d690", "#d9c070", "#c4a24c"],
    etiquetas: ["Brillante", "Oro", "Tostado"],
  },
];

const segundos37cambio = 5;

export default function Tipos37vino() {
  const [numero37tipo, poner37tipo] = useState(0);
  const tipo37actual = lista37tipos[numero37tipo];

  // cada 5 segundos pasa al siguiente tipo (si la persona elige uno, el reloj vuelve a empezar)
  useEffect(() => {
    const reloj37cambio = setTimeout(() => {
      poner37tipo((numero37tipo + 1) % lista37tipos.length);
    }, segundos37cambio * 1000);
    return () => clearTimeout(reloj37cambio);
  }, [numero37tipo]);

  return (
    <section className="tipos37seccion" style={{ "--tipos37fondo": tipo37actual.fondo }} aria-labelledby="titulo37tipos">
      <div className="tipos37estante">
        <div className="tipos37botellas">
          {lista37tipos.map((cada37tipo, numero37cada) => (
            <button
              key={cada37tipo.tipo}
              type="button"
              className="tipos37botella"
              aria-pressed={numero37cada === numero37tipo}
              aria-label={`Ver vino ${cada37tipo.tipo.toLowerCase()}`}
              onClick={() => poner37tipo(numero37cada)}
            >
              <Botella37svg color37vino={cada37tipo.color} />
              <span>{cada37tipo.tipo}</span>
            </button>
          ))}
        </div>
        <div className="tipos37tabla" aria-hidden="true" />
      </div>

      <div className="tipos37texto">
        <p className="tipos37antes">Tipos de vino</p>
        {/* key: el texto vuelve a aparecer con animacion en cada cambio */}
        <div key={tipo37actual.tipo} className="tipos37cambio" aria-live="polite">
          <h2 id="titulo37tipos">{tipo37actual.tipo}</h2>
          <p>{tipo37actual.texto}</p>
          <ul className="tipos37datos">
            <li>
              <Icono37svg nombre37icono="termometro" /> Servir a {tipo37actual.temperatura}
            </li>
            <li>
              <Icono37svg nombre37icono="cubiertos" /> {tipo37actual.comida}
            </li>
          </ul>
          <div className="tipos37escala" aria-hidden="true">
            {tipo37actual.escala.map((cada37color) => (
              <span key={cada37color} style={{ background: cada37color }} />
            ))}
          </div>
          <div className="tipos37etiquetas">
            {tipo37actual.etiquetas.map((cada37etiqueta) => (
              <span key={cada37etiqueta}>{cada37etiqueta}</span>
            ))}
          </div>
          <Link className="enlace37flecha" href={`/vinos?tipo=${tipo37actual.tipo}`}>
            Ver vinos de este tipo <Icono37svg nombre37icono="flecha-der" />
          </Link>
        </div>

        <div className="tipos37puntos">
          {lista37tipos.map((cada37tipo, numero37cada) => (
            <button key={cada37tipo.tipo} type="button" aria-label={cada37tipo.tipo} aria-pressed={numero37cada === numero37tipo} onClick={() => poner37tipo(numero37cada)}>
              {numero37cada === numero37tipo && <span key={numero37tipo} className="tipos37progreso" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
