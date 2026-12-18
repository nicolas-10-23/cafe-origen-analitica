const { generarVentas } = require("./generador.js");
const Analitica = require("./analitica.js");

const tamaños = [1000, 2000, 4000, 8000, 16000];

for (const n of tamaños) {
  const ventas = generarVentas(n);
  const etiqueta = `clientesRecurrentes n=${n}`;

  console.time(etiqueta);
  Analitica.clientesRecurrentes(ventas);
  console.timeEnd(etiqueta);
}
