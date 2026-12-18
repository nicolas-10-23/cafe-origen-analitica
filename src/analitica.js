class Analitica {
  static valorVenta(venta) {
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

  static totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
      if (venta && venta.cantidad > 0) {
        total += this.valorVenta(venta);
      }
    }

    return total;
  }

  static unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
      if (venta && typeof venta.cantidad === "number") {
        unidades += venta.cantidad;
      }
    }

    return unidades;
  }

  static ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
      if (
        venta &&
        venta.cantidad > 0 &&
        (mayor === null || this.valorVenta(venta) > this.valorVenta(mayor))
      ) {
        mayor = venta;
      }
    }

    return mayor;
  }

  static ticketPromedio(ventas) {
    let total = 0;
    let ventasValidas = 0;

    for (const venta of ventas) {
      if (venta && venta.cantidad > 0) {
        total += this.valorVenta(venta);
        ventasValidas += 1;
      }
    }

    if (ventasValidas === 0) {
      return 0;
    }

    return Math.round((total / ventasValidas) * 100) / 100;
  }

  static ventasPorCiudad(ventas, ciudad) {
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
        total += this.valorVenta(venta);
      }
    }

    return total;
  }

  static totalVendidoM(ventas) {
    return ventas
      .filter((venta) => venta && venta.cantidad > 0)
      .reduce((total, venta) => total + this.valorVenta(venta), 0);
  }

  static unidadesVendidasM(ventas) {
    return ventas.reduce((unidades, venta) => {
      if (venta && typeof venta.cantidad === "number") {
        return unidades + venta.cantidad;
      }

      return unidades;
    }, 0);
  }

  static ventasPorCiudadM(ventas, ciudad) {
    if (typeof ciudad !== "string") {
      return 0;
    }

    const ciudadObjetivo = ciudad.trim().toLowerCase();

    return ventas
      .filter(
        (venta) =>
          venta &&
          typeof venta.ciudad === "string" &&
          venta.ciudad.trim().toLowerCase() === ciudadObjetivo
      )
      .reduce((total, venta) => total + this.valorVenta(venta), 0);
  }

  static totalPorCiudad(ventas) {
    const nombresCiudad = {
      "medellín": "Medellín",
      "bogotá": "Bogotá",
      "cali": "Cali",
      "pereira": "Pereira",
    };

    return ventas.reduce((totales, venta) => {
      if (!venta || venta.cantidad <= 0 || typeof venta.ciudad !== "string") {
        return totales;
      }

      const clave = venta.ciudad.trim().toLowerCase();
      const ciudad = nombresCiudad[clave] || venta.ciudad.trim();

      totales[ciudad] = (totales[ciudad] || 0) + this.valorVenta(venta);
      return totales;
    }, {});
  }

  static unidadesPorProducto(ventas) {
    return ventas.reduce((unidades, venta) => {
      if (
        !venta ||
        typeof venta.producto !== "string" ||
        typeof venta.cantidad !== "number"
      ) {
        return unidades;
      }

      const producto = venta.producto.trim();
      unidades[producto] = (unidades[producto] || 0) + venta.cantidad;
      return unidades;
    }, {});
  }

  static topProductosPorValor(ventas, k) {
    const totales = ventas.reduce((acumulado, venta) => {
      if (!venta || venta.cantidad <= 0 || typeof venta.producto !== "string") {
        return acumulado;
      }

      const producto = venta.producto.trim();
      acumulado[producto] = (acumulado[producto] || 0) + this.valorVenta(venta);
      return acumulado;
    }, {});

    const lista = Object.entries(totales).map(([producto, valor]) => ({
      producto,
      valor,
    }));

    return [...lista].sort((a, b) => b.valor - a.valor).slice(0, k);
  }

  static ventasDelDia(ventas, fecha) {
    if (typeof fecha !== "string") {
      return [];
    }

    return ventas.filter((venta) => venta && venta.fecha === fecha);
  }

  static primeraVenta(ventas, contador) {
    contador.ops += 1;
    return ventas[0] || null;
  }

  static totalVendidoContado(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
      contador.ops += 1;

      contador.ops += 1;
      if (venta && venta.cantidad > 0) {
        total += this.valorVenta(venta);
      }
    }

    return total;
  }

  static ventaMayorContado(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
      contador.ops += 1;

      contador.ops += 1;
      if (venta && venta.cantidad > 0) {
        contador.ops += 1;
        if (mayor === null || this.valorVenta(venta) > this.valorVenta(mayor)) {
          mayor = venta;
        }
      }
    }

    return mayor;
  }

  static totalPorCiudadContado(ventas, contador) {
    const nombresCiudad = {
      "medellín": "Medellín",
      "bogotá": "Bogotá",
      "cali": "Cali",
      "pereira": "Pereira",
    };

    return ventas.reduce((totales, venta) => {
      contador.ops += 1;

      contador.ops += 1;
      if (!venta || venta.cantidad <= 0 || typeof venta.ciudad !== "string") {
        return totales;
      }

      const clave = venta.ciudad.trim().toLowerCase();
      const ciudad = nombresCiudad[clave] || venta.ciudad.trim();

      totales[ciudad] = (totales[ciudad] || 0) + this.valorVenta(venta);
      return totales;
    }, {});
  }

  static clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
      for (let j = i + 1; j < ventas.length; j++) {
        if (
          ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)
        ) {
          recurrentes.push(ventas[i].cliente);
        }
      }
    }

    return recurrentes;
  }

  static totalCiudadCadena(ventas, ciudad) {
    if (typeof ciudad !== "string") {
      return 0;
    }

    const ciudadObjetivo = ciudad.trim().toLowerCase();

    return ventas
      .map((venta) => ({
        ...venta,
        ciudad:
          venta && typeof venta.ciudad === "string"
            ? venta.ciudad.trim().toLowerCase()
            : "",
      }))
      .filter((venta) => venta.ciudad === ciudadObjetivo)
      .map((venta) => this.valorVenta(venta))
      .reduce((total, valor) => total + valor, 0);
  }

  static totalCiudadUnaPasada(ventas, ciudad) {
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
        total += this.valorVenta(venta);
      }
    }

    return total;
  }

  static clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
      if (!venta) {
        continue;
      }

      const cliente = venta.cliente;

      if (vistos.has(cliente)) {
        recurrentes.add(cliente);
      } else {
        vistos.add(cliente);
      }
    }

    if (recurrentes.size === 0) {
      return [];
    }

    return [...recurrentes];
  }

  static comprasPorCliente(ventas) {
    const conteo = new Map();

    for (const venta of ventas) {
      if (!venta) {
        continue;
      }

      const cliente = venta.cliente;

      if (conteo.has(cliente)) {
        conteo.set(cliente, conteo.get(cliente) + 1);
      } else {
        conteo.set(cliente, 1);
      }
    }

    return conteo;
  }

  static clientesRecurrentesMap(ventas) {
    const conteo = this.comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of conteo) {
      if (cantidad > 1) {
        recurrentes.push(cliente);
      }
    }

    return recurrentes;
  }

  static productoEstrellaPorCiudad(ventas) {
    const nombresCiudad = {
      "medellín": "Medellín",
      "bogotá": "Bogotá",
      "cali": "Cali",
      "pereira": "Pereira",
    };
    const conteosPorCiudad = new Map();

    for (const venta of ventas) {
      if (
        !venta ||
        typeof venta.ciudad !== "string" ||
        typeof venta.producto !== "string"
      ) {
        continue;
      }

      const claveCiudad = venta.ciudad.trim().toLowerCase();
      const ciudad = nombresCiudad[claveCiudad] || venta.ciudad.trim();
      const producto = venta.producto.trim();

      if (!conteosPorCiudad.has(ciudad)) {
        conteosPorCiudad.set(ciudad, new Map());
      }

      const conteoProductos = conteosPorCiudad.get(ciudad);
      const apariciones = conteoProductos.get(producto) || 0;
      conteoProductos.set(producto, apariciones + 1);
    }

    const resultado = {};

    for (const [ciudad, conteoProductos] of conteosPorCiudad) {
      let productoEstrella = null;
      let maxApariciones = 0;

      for (const [producto, apariciones] of conteoProductos) {
        if (apariciones > maxApariciones) {
          maxApariciones = apariciones;
          productoEstrella = producto;
        }
      }

      resultado[ciudad] = productoEstrella;
    }

    return resultado;
  }

  static primerClienteUnico(ventas) {
    const conteo = new Map();

    for (const venta of ventas) {
      if (!venta) {
        continue;
      }

      const cliente = venta.cliente;
      const actual = conteo.get(cliente) || 0;
      conteo.set(cliente, actual + 1);
    }

    for (const venta of ventas) {
      if (!venta) {
        continue;
      }

      if (conteo.get(venta.cliente) === 1) {
        return venta.cliente;
      }
    }

    return null;
  }

  static mejorSemanaBruta(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
      return null;
    }

    let mejorTotal = null;
    let inicioDia = 0;

    for (let i = 0; i <= dias.length - k; i++) {
      let suma = 0;

      for (let j = i; j < i + k; j++) {
        suma += dias[j];
      }

      if (mejorTotal === null || suma > mejorTotal) {
        mejorTotal = suma;
        inicioDia = i + 1;
      }
    }

    return { inicioDia, total: mejorTotal };
  }

  static mejorSemana(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
      return null;
    }

    let sumaVentana = 0;

    for (let i = 0; i < k; i++) {
      sumaVentana += dias[i];
    }

    let mejorTotal = sumaVentana;
    let inicioDia = 1;

    for (let i = k; i < dias.length; i++) {
      sumaVentana = sumaVentana + dias[i] - dias[i - k];

      if (sumaVentana > mejorTotal) {
        mejorTotal = sumaVentana;
        inicioDia = i - k + 2;
      }
    }

    return { inicioDia, total: mejorTotal };
  }
}

module.exports = Analitica;
