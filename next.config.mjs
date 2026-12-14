// configuracion de next
// allowedDevOrigins: en modo desarrollo (npm run dev) next bloquea las direcciones que no sean
// "localhost". Sin esto, si abres la pagina por la direccion de red (Network: http://192.168.x.x:3000)
// o por 127.0.0.1, la pagina se ve pero los botones no funcionan (por ejemplo el de la edad).
// solo afecta a npm run dev; no cambia nada en la version final.
const configuracion37next = {
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
};
export default configuracion37next;
