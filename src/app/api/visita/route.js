// cuenta una visita
// - no cuenta robots, ni a quien esta en modo administrador
// - un visitante distinto = una cookie distinta; una visita = una sesion del navegador
import { NextResponse } from "next/server";
import { visitante37id, admin37actual } from "@/funciones/manejo37sesion";
import { registrar37visita } from "@/funciones/registro37sitio";

export const dynamic = "force-dynamic";

export async function POST(pedido37web) {
  const agente37navegador = pedido37web.headers.get("user-agent") || "";
  if (!agente37navegador || /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget/i.test(agente37navegador)) {
    return NextResponse.json({ contada: false });
  }
  if (await admin37actual()) return NextResponse.json({ contada: false });

  try {
    const id37visitante = await visitante37id(true);
    await registrar37visita(id37visitante);
    return NextResponse.json({ contada: true });
  } catch (e) {
    return NextResponse.json({ contada: false }, { status: 500 });
  }
}
