// constantes y funciones pequeñas que usan la tienda y el panel

export const zona37horaria = "America/La_Paz"; // zona de la tienda
export const tipos37vino = ["Tinto", "Blanco", "Rosado", "Espumante"];
export const sensaciones37vino = ["ligero", "sedoso", "profundo"];
export const estados37pedido = ["Pendiente", "Pagado", "Enviado", "Entregado", "Cancelado"];
export const estados37finales = ["Entregado", "Cancelado"]; // ya no se pueden cambiar
export const stock37bajo = 5;

// color que representa a cada tipo de vino
export const color37tipo = {
  Tinto: "#710919",
  Blanco: "#d8c77b",
  Rosado: "#ef8a91",
  Espumante: "#e8c9a0",
};

export const plural37tipo = {
  Tinto: "Tintos",
  Blanco: "Blancos",
  Rosado: "Rosados",
  Espumante: "Espumantes",
};

// 1480 -> "bs 1.480"
export function precio37bs(numero37precio) {
  return "Bs " + Number(numero37precio).toLocaleString("es-BO");
}

// precio con la oferta ya descontada
export function precio37final(un37vino) {
  if (!un37vino.oferta) return un37vino.precio;
  return Math.round((un37vino.precio * (100 - un37vino.oferta)) / 100);
}

// liston segun el precio de lista: mientras mas caro, mejor el liston
// bronce: menos de 250 / plata: 250 a 399 / oro: 400 a 599 / platino: 600 o mas
export function liston37vino(precio37lista) {
  if (precio37lista >= 600) return "platino";
  if (precio37lista >= 400) return "oro";
  if (precio37lista >= 250) return "plata";
  return "bronce";
}

// "2026-11-28" -> "28 nov 2026"
export function fecha37texto(fecha37iso, opciones37fecha = { day: "numeric", month: "short", year: "numeric" }) {
  return new Date(fecha37iso + "T12:00:00Z").toLocaleDateString("es-BO", { ...opciones37fecha, timeZone: "UTC" });
}

// fecha de hoy en bolivia, formato "aaaa-mm-dd"
export function fecha37hoy() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: zona37horaria }).format(new Date());
}

// hora actual en bolivia, formato "hh:mm"
export function hora37ahora() {
  return new Intl.DateTimeFormat("es-BO", { timeZone: zona37horaria, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}

// numero del dia de hoy con lunes = 0 (para la tabla de horarios)
export function dia37semana() {
  const dia37domingo = new Date(fecha37hoy() + "T12:00:00Z").getUTCDay(); // domingo = 0
  return (dia37domingo + 6) % 7;
}

export function es37tinto(un37vino) {
  return un37vino.tipo === "Tinto";
}

export function primer37nombre(nombre37completo) {
  return String(nombre37completo).split(" ")[0];
}

export function suma37botellas(lista37items) {
  return lista37items.reduce((suma37total, cada37item) => suma37total + cada37item.cantidad, 0);
}

// "1 botella" o "5 botellas"
export function texto37botellas(cantidad37botellas) {
  return cantidad37botellas === 1 ? "1 botella" : `${cantidad37botellas} botellas`;
}

// clase de color para la etiqueta del estado de un pedido
export function clase37estado(estado37pedido) {
  if (estado37pedido === "Pagado" || estado37pedido === "Entregado") return "exito";
  if (estado37pedido === "Pendiente") return "aviso";
  if (estado37pedido === "Cancelado") return "error";
  return "neutro";
}

// botellas vendidas de cada vino (sin contar pedidos cancelados)
export function ventas37vino(lista37pedidos) {
  const cuenta37ventas = {};
  for (const cada37pedido of lista37pedidos) {
    if (cada37pedido.estado === "Cancelado") continue;
    for (const cada37item of cada37pedido.items) {
      cuenta37ventas[cada37item.id37vino] = (cuenta37ventas[cada37item.id37vino] || 0) + cada37item.cantidad;
    }
  }
  return cuenta37ventas;
}
