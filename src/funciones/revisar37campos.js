// revision de formularios en el servidor
// el navegador ya revisa con "required", "min", etc. pero eso se puede saltar,
// por eso cada accion vuelve a revisar aqui antes de guardar

export function texto37campo(formulario37datos, nombre37campo) {
  return String(formulario37datos.get(nombre37campo) ?? "").trim();
}

// numero entero dentro de un rango, o null si no sirve
export function entero37campo(formulario37datos, nombre37campo, minimo37valor = 0, maximo37valor = 999999999) {
  const numero37valor = Number(formulario37datos.get(nombre37campo));
  const sirve37numero = Number.isInteger(numero37valor) && numero37valor >= minimo37valor && numero37valor <= maximo37valor;
  return sirve37numero ? numero37valor : null;
}

export function es37correo(valor37texto) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor37texto);
}

export function es37fecha(valor37texto) {
  return /^\d{4}-\d{2}-\d{2}$/.test(valor37texto);
}

export function es37hora(valor37texto) {
  return /^\d{2}:\d{2}$/.test(valor37texto);
}

// respuesta de error para el formulario: mensaje + lo que escribio la persona
export function error37form(mensaje37error, formulario37datos) {
  return {
    error: mensaje37error,
    valores: formulario37datos ? Object.fromEntries(formulario37datos) : {},
  };
}
