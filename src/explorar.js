const datos = require("./datos.js");

function mostrarCantidadRegistros() {
  const cantidadRegistros = datos.ventas.length;
  console.log(`Cantidad de registros de ventas: ${cantidadRegistros}`);
}

function mostrarPrimerRegistro() {
  const primerRegistro = datos.ventas[0];
  console.log("Primer registro de ventas:");
  console.log(primerRegistro);
}

function mostrarUltimoRegistro() {
  const ultimoRegistro = datos.ventas[datos.ventas.length - 1];
  console.log("Último registro de ventas:");
  console.log(ultimoRegistro);
}

function mostrarProductoPorIndice(indice) {
  const venta = datos.ventas[indice];
  if (venta) {
    console.log(`Producto en el índice ${indice}:`);
    console.log(venta.producto);
  } else {
    console.log(`No se encontró una venta en el índice ${indice}.`);
  }
}

mostrarCantidadRegistros();
mostrarPrimerRegistro();
mostrarUltimoRegistro();
mostrarProductoPorIndice(4);

console.table(datos.ventas);

module.exports = {
  mostrarCantidadRegistros,
  mostrarPrimerRegistro,
  mostrarUltimoRegistro,
  mostrarProductoPorIndice,
};
