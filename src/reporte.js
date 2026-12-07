const { ventas } = require("./datos.js");
const Analitica = require("./analitica.js");

function cop(valor) {
  return "$" + Number(valor).toLocaleString("es-CO");
}

function mostrarResumenGeneral(ventas) {
  console.log("=== RESUMEN GENERAL ===");
  console.log(`Total vendido: ${cop(Analitica.totalVendido(ventas))}`);
  console.log(`Unidades vendidas: ${Analitica.unidadesVendidas(ventas)}`);
  console.log(`Ticket promedio: ${cop(Analitica.ticketPromedio(ventas))}`);

  const mayor = Analitica.ventaMayor(ventas);
  if (mayor) {
    console.log(
      `Venta mayor: id ${mayor.id} | ${mayor.ciudad} | ${cop(Analitica.valorVenta(mayor))}`
    );
  } else {
    console.log("Venta mayor: sin ventas válidas");
  }
  console.log("");
}

function mostrarVentasPorCiudad(ventas) {
  console.log("=== VENTAS POR CIUDAD ===");
  const filas = Object.entries(Analitica.totalPorCiudad(ventas)).map(
    ([ciudad, total]) => ({
      ciudad,
      total: cop(total),
    })
  );
  console.table(filas);
  console.log("");
}

function mostrarUnidadesPorProducto(ventas) {
  console.log("=== UNIDADES POR PRODUCTO ===");
  const filas = Object.entries(Analitica.unidadesPorProducto(ventas)).map(
    ([producto, unidades]) => ({
      producto,
      unidades,
    })
  );
  console.table(filas);
  console.log("");
}

function mostrarTopProductos(ventas, k) {
  console.log(`=== TOP ${k} PRODUCTOS POR VALOR ===`);
  const filas = Analitica.topProductosPorValor(ventas, k).map((item) => ({
    producto: item.producto,
    valor: cop(item.valor),
  }));
  console.table(filas);
  console.log("");
}

function mostrarResumenDia(ventas, fecha) {
  console.log(`=== RESUMEN DEL DÍA ${fecha} ===`);
  const ventasDia = Analitica.ventasDelDia(ventas, fecha);

  if (ventasDia.length === 0) {
    console.log("Sin ventas para esta fecha.");
  }

  console.log(`Ventas registradas: ${ventasDia.length}`);
  console.log(`Total vendido: ${cop(Analitica.totalVendido(ventasDia))}`);
  console.log(`Unidades vendidas: ${Analitica.unidadesVendidas(ventasDia)}`);
  console.log(`Ticket promedio: ${cop(Analitica.ticketPromedio(ventasDia))}`);
  console.log("");
}

mostrarResumenGeneral(ventas);
mostrarVentasPorCiudad(ventas);
mostrarUnidadesPorProducto(ventas);
mostrarTopProductos(ventas, 3);
mostrarResumenDia(ventas, "2026-09-04");
mostrarResumenDia(ventas, "2026-09-07");
