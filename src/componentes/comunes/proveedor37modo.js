"use client";
// guarda el modo de color (tinta / blanca) para que cualquier componente lo use
// tinta = vinos tintos (oscuro) / blanca = vinos claros (claro)
import { createContext, useContext, useEffect, useState } from "react";
import { clave37modo } from "@/funciones/script37inicio";

const contexto37modo = createContext({ modo37actual: "blanca", cambiar37modo: () => {} });

export function usar37modo() {
  return useContext(contexto37modo);
}

export default function Proveedor37modo({ children }) {
  const [modo37actual, poner37modo] = useState("blanca");

  // al cargar, leer el modo que dejo el script del <head>
  useEffect(() => {
    poner37modo(document.documentElement.getAttribute("data-modo37color") || "blanca");
  }, []);

  function cambiar37modo(modo37nuevo) {
    document.documentElement.setAttribute("data-modo37color", modo37nuevo);
    try {
      localStorage.setItem(clave37modo, modo37nuevo);
    } catch (e) {
      // si el navegador no deja guardar, no pasa nada
    }
    poner37modo(modo37nuevo);
  }

  return <contexto37modo.Provider value={{ modo37actual, cambiar37modo }}>{children}</contexto37modo.Provider>;
}
