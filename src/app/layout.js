// plantilla principal: letras, estilos generales y modo de color
import "@fontsource/italiana";
import "@fontsource-variable/dm-sans";
import "./estilos/estilo37general.css";
import { script37inicio } from "@/funciones/script37inicio";
import Proveedor37modo from "@/componentes/comunes/proveedor37modo";

export const metadata = {
  title: { default: "Tinta, tienda de vinos", template: "%s | Tinta" },
  description: "Tienda de vinos en Bolivia: tintos, blancos, rosados y espumantes. Envíos a todo el país.",
  icons: { icon: "/favicon.svg" },
};

// los datos cambian con cada compra: las paginas se arman siempre al momento
export const dynamic = "force-dynamic";

export default function plantilla37principal({ children }) {
  return (
    <html lang="es" data-modo37color="blanca" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: script37inicio }} />
      </head>
      <body>
        <Proveedor37modo>{children}</Proveedor37modo>
      </body>
    </html>
  );
}
