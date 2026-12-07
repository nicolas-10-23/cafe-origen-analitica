const { generarVentas } = require("./generador.js");
const Analitica = require("./analitica.js");

const tamaños = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamaños) {
  const ventas = generarVentas(n);

  const c1 = { ops: 0 };
  const c2 = { ops: 0 };
  const c3 = { ops: 0 };
  const c4 = { ops: 0 };

  Analitica.primeraVenta(ventas, c1);
  Analitica.totalVendidoContado(ventas, c2);
  Analitica.ventaMayorContado(ventas, c3);
  Analitica.totalPorCiudadContado(ventas, c4);

  resultados.push({
    n,
    primeraVenta: c1.ops,
    totalVendido: c2.ops,
    ventaMayor: c3.ops,
    totalPorCiudad: c4.ops,
  });
}

console.table(resultados);
