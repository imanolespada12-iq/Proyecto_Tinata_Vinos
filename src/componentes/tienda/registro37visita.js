"use client";
// avisa al servidor que alguien entro al sitio (una vez por sesion del navegador, no en cada pagina)
import { useEffect } from "react";

export default function Registro37visita() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("tinta37visita")) return;
      window.sessionStorage.setItem("tinta37visita", "1");
    } catch (e) {
      // sin sessionStorage se cuenta igual, una vez por carga
    }
    fetch("/api/visita", { method: "POST", keepalive: true }).catch(() => {});
  }, []);
  return null;
}
