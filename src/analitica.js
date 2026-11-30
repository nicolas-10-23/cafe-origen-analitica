function valorVenta(venta) {
  if (!venta) {
    return 0;
  }

  const cantidad = venta.cantidad;
  const precio = venta.precio;

  if (typeof cantidad !== "number" || typeof precio !== "number") {
    return 0;
  }

  return cantidad * precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    if (venta && venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    if (venta && typeof venta.cantidad === "number") {
      unidades += venta.cantidad;
    }
  }

  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (
      venta &&
      venta.cantidad > 0 &&
      (mayor === null || valorVenta(venta) > valorVenta(mayor))
    ) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let ventasValidas = 0;

  for (const venta of ventas) {
    if (venta && venta.cantidad > 0) {
      total += valorVenta(venta);
      ventasValidas += 1;
    }
  }

  if (ventasValidas === 0) {
    return 0;
  }

  return Math.round((total / ventasValidas) * 100) / 100;
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;

  if (typeof ciudad !== "string") {
    return total;
  }

  const ciudadObjetivo = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    if (
      venta &&
      typeof venta.ciudad === "string" &&
      venta.ciudad.trim().toLowerCase() === ciudadObjetivo
    ) {
      total += valorVenta(venta);
    }
  }

  return total;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
};
