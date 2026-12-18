const { generarVentas } = require("./generador.js");
const Analitica = require("./analitica.js");

const tamaños = [1000, 10000, 100000];

for (const n of tamaños) {
  const ventas = generarVentas(n);

  if (n <= 10000) {
    console.time(`original n=${n}`);
    Analitica.clientesRecurrentes(ventas);
    console.timeEnd(`original n=${n}`);
  } else {
    console.log(`original n=${n}: omitido (muy lento, ~68.7s medidos en MR6 para 100000)`);
  }

  console.time(`set n=${n}`);
  Analitica.clientesRecurrentesSet(ventas);
  console.timeEnd(`set n=${n}`);

  console.time(`map n=${n}`);
  Analitica.clientesRecurrentesMap(ventas);
  console.timeEnd(`map n=${n}`);

  console.log("---");
}
