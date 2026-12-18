# Café Origen — Motor de analítica v1.0

Motor de analítica en Node.js para procesar ventas de Café Origen. Lee datos, calcula indicadores, genera reportes comerciales y compara rendimiento entre versiones.

## Requisitos

- Node.js (probado con Node 26.x). No requiere dependencias externas.

## Cómo ejecutar

### Reporte final (datos reales del Día 1)

```bash
node src/reporte.js
```

### Reporte final con n ventas generadas

```bash
node src/reporte.js 100000
```

El parámetro `n` debe ser un entero mayor a 0. El reporte genera ventas realistas con la misma estructura del Día 1 y muestra todas las secciones.

### Otros scripts útiles

```bash
node src/explorar.js              # Exploración inicial de datos (Día 1)
node src/verificar.js             # Verifica que métodos con ciclos y con métodos de arreglo den igual
node src/medir.js                 # Conteo de operaciones (MiniReto 5)
node src/medir-recurrentes.js     # Tiempos de clientesRecurrentes original (MiniReto 6)
node src/medir-recurrentes-opt.js # Comparación original vs Set/Map (MiniReto 9)
node src/medir-ventana.js         # Comparación fuerza bruta vs ventana deslizante (MiniReto 11)
```

## Qué preguntas responde el reporte

1. **Resumen general:** total vendido, unidades vendidas, venta mayor y ticket promedio.
2. **Ventas por ciudad:** total vendido por ciudad.
3. **Unidades por producto:** unidades vendidas por producto.
4. **Top 3 productos por valor:** productos con mayor valor vendido.
5. **Resumen por día:** indicadores de una fecha con ventas y una fecha sin ventas (modo real).
6. **Clientes recurrentes:** clientes que compraron más de una vez (versión optimizada con `Set`).
7. **Producto estrella por ciudad:** producto con más apariciones por ciudad.
8. **Combo de regalo sugerido:** dos productos que suman exacto $87.000 (tarjeta regalo).
9. **Par más cercano al presupuesto:** dos productos con mayor suma sin superar $100.000.
10. **Cliente para cupón:** primer cliente que aparece una sola vez en el historial.
11. **Mejor semana:** ventana de 7 días consecutivos con mayor total (septiembre en modo real; por fechas en modo generado).

## Estructura del proyecto

```text
cafe-origen-analitica/
├── README.md                 # Documentación del producto
├── RENDIMIENTO.md            # Complejidades, mediciones, proyección y comparación v0.1 vs v1.0
├── bitacora.md               # Bitácora de decisiones, trazas y cierre de la semana
└── src/
    ├── datos.js              # Datos crudos (ventas Día 1 + serie diaria septiembre)
    ├── catalogo.js           # Catálogo de productos y funciones de combo/presupuesto
    ├── generador.js          # Generador de ventas realistas (n registros)
    ├── analitica.js          # Motor de analítica (clase Analitica, métodos static)
    ├── explorar.js           # Exploración inicial de datos
    ├── verificar.js          # Verificación ciclos vs métodos de arreglo
    ├── medir.js              # Medición de operaciones (Big O)
    ├── medir-recurrentes.js  # Medición O(n^2) clientes recurrentes
    ├── medir-recurrentes-opt.js # Medición Set/Map vs original
    ├── medir-ventana.js      # Medición ventana deslizante vs fuerza bruta
    └── reporte.js            # Reporte final v1.0 (node src/reporte.js [n])
```

## Notas

- `src/datos.js` se mantiene como dato crudo; la normalización se hace en las funciones.
- Las funciones del motor son métodos `static` puros en `Analitica` (sin estado ni instancias).
- El reporte v1.0 usa versiones optimizadas (sin funciones O(n²) en el flujo del reporte).
- La evidencia de rendimiento y la comparación v0.1 vs v1.0 están en `RENDIMIENTO.md`.
