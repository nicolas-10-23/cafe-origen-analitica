const { ventas } = require("./datos.js");
const Analitica = require("./analitica.js");

const pares = [
  ["totalVendido", Analitica.totalVendido(ventas), Analitica.totalVendidoM(ventas)],
  ["unidadesVendidas", Analitica.unidadesVendidas(ventas), Analitica.unidadesVendidasM(ventas)],
  [
    "ventasPorCiudad",
    Analitica.ventasPorCiudad(ventas, "medellín "),
    Analitica.ventasPorCiudadM(ventas, "medellín "),
  ],
];

for (const [nombre, ciclo, metodo] of pares) {
  const resultado = ciclo === metodo ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${resultado}`);
}
