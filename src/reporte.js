const { ventas, ventasDiariasSeptiembre } = require("./datos.js");
const { generarVentas } = require("./generador.js");
const { catalogo, comboRegalo, parMasCercano } = require("./catalogo.js");
const Analitica = require("./analitica.js");

function formatoPesos(valor) {
  return `$${valor.toLocaleString("es-CO")}`;
}

function obtenerVentas() {
  const argumento = process.argv[2];

  if (!argumento) {
    return { ventas: ventas, etiqueta: "datos reales (Día 1)", modo: "real" };
  }

  const n = Number(argumento);

  if (!Number.isInteger(n) || n <= 0) {
    console.log("Uso: node src/reporte.js [n]");
    console.log("n debe ser un entero mayor a 0. Ejemplo: node src/reporte.js 100000");
    process.exit(1);
  }

  return { ventas: generarVentas(n), etiqueta: `${n} ventas generadas`, modo: "generado" };
}

function mostrarResumenGeneral(ventasActuales) {
  console.log("=== REPORTE CAFÉ ORIGEN v1.0 ===");
  console.log("");
  console.log("1) Resumen general");
  console.log(`- Total vendido: ${formatoPesos(Analitica.totalVendido(ventasActuales))}`);
  console.log(`- Unidades vendidas: ${Analitica.unidadesVendidas(ventasActuales)}`);

  const mayor = Analitica.ventaMayor(ventasActuales);
  if (mayor) {
    console.log(
      `- Venta mayor: #${mayor.id} ${mayor.producto} (${mayor.ciudad}) ${formatoPesos(Analitica.valorVenta(mayor))}`
    );
  } else {
    console.log("- Venta mayor: no hay ventas válidas");
  }

  console.log(`- Ticket promedio: ${formatoPesos(Analitica.ticketPromedio(ventasActuales))}`);
  console.log("");
}

function mostrarVentasPorCiudad(ventasActuales) {
  console.log("2) Ventas por ciudad");

  const porCiudad = Analitica.totalPorCiudad(ventasActuales);
  const ciudades = Object.keys(porCiudad);

  if (ciudades.length === 0) {
    console.log("- No hay ventas por ciudad para mostrar.");
    console.log("");
    return;
  }

  for (const ciudad of ciudades) {
    console.log(`- ${ciudad}: ${formatoPesos(porCiudad[ciudad])}`);
  }

  console.log("");
}

function mostrarUnidadesPorProducto(ventasActuales) {
  console.log("3) Unidades por producto");

  const porProducto = Analitica.unidadesPorProducto(ventasActuales);
  const productos = Object.keys(porProducto);

  if (productos.length === 0) {
    console.log("- No hay unidades por producto para mostrar.");
    console.log("");
    return;
  }

  for (const producto of productos) {
    console.log(`- ${producto}: ${porProducto[producto]} unidades`);
  }

  console.log("");
}

function mostrarTop3(ventasActuales) {
  console.log("4) Top 3 productos por valor");

  const top3 = Analitica.topProductosPorValor(ventasActuales, 3);

  if (top3.length === 0) {
    console.log("- No hay productos para ranking.");
    console.log("");
    return;
  }

  for (let i = 0; i < top3.length; i++) {
    const item = top3[i];
    console.log(`${i + 1}. ${item.producto}: ${formatoPesos(item.valor)}`);
  }

  console.log("");
}

function mostrarResumenDia(ventasActuales, fecha) {
  const ventasDia = Analitica.ventasDelDia(ventasActuales, fecha);
  console.log(`- Día ${fecha}`);

  if (ventasDia.length === 0) {
    console.log("  No hubo ventas registradas en esta fecha.");
  }

  console.log(`  Ventas: ${ventasDia.length}`);
  console.log(`  Total vendido: ${formatoPesos(Analitica.totalVendido(ventasDia))}`);
  console.log(`  Unidades: ${Analitica.unidadesVendidas(ventasDia)}`);
  console.log(`  Ticket promedio: ${formatoPesos(Analitica.ticketPromedio(ventasDia))}`);
}

function mostrarSeccionDias(ventasActuales, modo) {
  console.log("5) Resumen por día");

  if (modo === "real") {
    mostrarResumenDia(ventasActuales, "2026-09-04");
    mostrarResumenDia(ventasActuales, "2026-09-07");
  } else {
    const fechas = [];
    for (const venta of ventasActuales) {
      if (venta && typeof venta.fecha === "string" && !fechas.includes(venta.fecha)) {
        fechas.push(venta.fecha);
      }
    }
    const primeras = fechas.slice(0, 2);
    for (const fecha of primeras) {
      mostrarResumenDia(ventasActuales, fecha);
    }
    if (primeras.length === 0) {
      console.log("- No hay fechas para mostrar.");
    }
  }

  console.log("");
}

function mostrarClientesRecurrentes(ventasActuales) {
  console.log("6) Clientes recurrentes");

  const recurrentes = Analitica.clientesRecurrentesSet(ventasActuales);

  if (recurrentes.length === 0) {
    console.log("- No se encontraron clientes recurrentes.");
    console.log("");
    return;
  }

  console.log(`- Total clientes recurrentes: ${recurrentes.length}`);
  console.log(`- Clientes: ${recurrentes.slice(0, 10).join(", ")}${recurrentes.length > 10 ? " ..." : ""}`);
  console.log("");
}

function mostrarProductoEstrellaPorCiudad(ventasActuales) {
  console.log("7) Producto estrella por ciudad");

  const estrellas = Analitica.productoEstrellaPorCiudad(ventasActuales);
  const ciudades = Object.keys(estrellas);

  if (ciudades.length === 0) {
    console.log("- No hay datos para mostrar.");
    console.log("");
    return;
  }

  for (const ciudad of ciudades) {
    console.log(`- ${ciudad}: ${estrellas[ciudad]}`);
  }

  console.log("");
}

function mostrarComboRegalo() {
  console.log("8) Combo de regalo sugerido (tarjeta $87.000)");

  const combo = comboRegalo(catalogo, 87000);

  if (!combo) {
    console.log("- No hay combinación exacta para $87.000.");
  } else {
    console.log(`- ${combo[0].producto} (${formatoPesos(combo[0].precio)}) + ${combo[1].producto} (${formatoPesos(combo[1].precio)})`);
    console.log(`- Suma: ${formatoPesos(combo[0].precio + combo[1].precio)}`);
  }

  console.log("");
  console.log("9) Par más cercano al presupuesto ($100.000)");
  const cercano = parMasCercano(catalogo, 100000);

  if (!cercano) {
    console.log("- No hay combinación dentro del presupuesto.");
  } else {
    console.log(`- ${cercano[0].producto} (${formatoPesos(cercano[0].precio)}) + ${cercano[1].producto} (${formatoPesos(cercano[1].precio)})`);
    console.log(`- Suma: ${formatoPesos(cercano[0].precio + cercano[1].precio)}`);
  }

  console.log("");
}

function mostrarClienteCupon(ventasActuales) {
  console.log("10) Cliente para cupón (primer cliente único)");

  const cliente = Analitica.primerClienteUnico(ventasActuales);

  if (!cliente) {
    console.log("- No se encontró un cliente único.");
    console.log("");
    return;
  }

  console.log(`- Cliente: ${cliente}`);
  console.log("");
}

function mostrarMejorSemana(ventasActuales, modo) {
  console.log("11) Mejor semana");

  if (modo === "real") {
    const mejor = Analitica.mejorSemana(ventasDiariasSeptiembre, 7);
    if (!mejor) {
      console.log("- No hay datos suficientes para calcular la mejor semana.");
    } else {
      console.log("- Serie: ventas diarias de septiembre (30 días, miles de pesos)");
      console.log(`- Mejor semana: inicia día ${mejor.inicioDia}, total ${mejor.total}`);
    }
  } else {
    const totalesPorFecha = new Map();
    for (const venta of ventasActuales) {
      if (!venta || typeof venta.fecha !== "string") {
        continue;
      }
      const valor = Analitica.valorVenta(venta);
      totalesPorFecha.set(venta.fecha, (totalesPorFecha.get(venta.fecha) || 0) + valor);
    }

    const fechas = [...totalesPorFecha.keys()].sort();
    const dias = fechas.map((fecha) => totalesPorFecha.get(fecha));
    const k = Math.min(7, dias.length);

    if (dias.length === 0) {
      console.log("- No hay fechas para calcular la mejor semana.");
    } else {
      const mejor = Analitica.mejorSemana(dias, k);
      console.log(`- Serie: total vendido por fecha (ventas generadas, ${dias.length} fechas)`);
      console.log(`- Mejor ventana de ${k} día(s): inicia en fecha ${fechas[mejor.inicioDia - 1]} (posición ${mejor.inicioDia} de ${dias.length}), total ${formatoPesos(mejor.total)}`);
      if (dias.length < 7) {
        console.log("- Nota: el generador usa 6 fechas; se muestra la ventana máxima disponible.");
      }
    }
  }

  console.log("");
}

function ejecutarReporte() {
  const { ventas: ventasActuales, etiqueta, modo } = obtenerVentas();

  console.time("Tiempo total reporte v1.0");
  console.log(`Fuente de datos: ${etiqueta}`);
  console.log("");

  mostrarResumenGeneral(ventasActuales);
  mostrarVentasPorCiudad(ventasActuales);
  mostrarUnidadesPorProducto(ventasActuales);
  mostrarTop3(ventasActuales);
  mostrarSeccionDias(ventasActuales, modo);
  mostrarClientesRecurrentes(ventasActuales);
  mostrarProductoEstrellaPorCiudad(ventasActuales);
  mostrarComboRegalo();
  mostrarClienteCupon(ventasActuales);
  mostrarMejorSemana(ventasActuales, modo);

  console.timeEnd("Tiempo total reporte v1.0");
}

ejecutarReporte();
