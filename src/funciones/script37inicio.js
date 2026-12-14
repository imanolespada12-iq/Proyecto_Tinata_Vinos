// pequeño script que va en el <head> y corre antes de pintar la pagina:
// 1) pone el modo de color guardado (tinta = oscuro, blanca = claro)
// 2) si la persona ya confirmo que es mayor de edad, oculta la ventana de edad
export const clave37modo = "tinta37modo";
export const clave37edad = "tinta37edad";

export const script37inicio = `(function(){
var modo37guardado, edad37guardada;
try { modo37guardado = localStorage.getItem("${clave37modo}"); edad37guardada = localStorage.getItem("${clave37edad}"); } catch (e) {}
if (modo37guardado !== "tinta" && modo37guardado !== "blanca") {
  modo37guardado = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "tinta" : "blanca";
}
document.documentElement.setAttribute("data-modo37color", modo37guardado);
if (edad37guardada === "si") document.documentElement.setAttribute("data-edad37ok", "si");
})();`;
