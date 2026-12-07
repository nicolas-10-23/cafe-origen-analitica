function generarVentas(n) {
  const productos = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Molino manual", precio: 120000 },
  ];
  const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];
  const fechas = [
    "2026-09-01",
    "2026-09-02",
    "2026-09-03",
    "2026-09-04",
    "2026-09-05",
    "2026-09-06",
  ];

  const ventas = [];
  const maxClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 0; i < n; i++) {
    const indiceProducto = Math.floor(Math.random() * productos.length);
    const productoElegido = productos[indiceProducto];

    ventas.push({
      id: i + 1,
      fecha: fechas[Math.floor(Math.random() * fechas.length)],
      cliente: "C" + (Math.floor(Math.random() * maxClientes) + 1),
      producto: productoElegido.producto,
      ciudad: ciudades[Math.floor(Math.random() * ciudades.length)],
      cantidad: Math.floor(Math.random() * 5) + 1,
      precio: productoElegido.precio,
    });
  }

  return ventas;
}

module.exports = { generarVentas};
