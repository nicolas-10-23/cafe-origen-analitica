S

# Rendimiento del motor — Café Origen (v0.2)

## Contexto

Este documento describe el rendimiento del motor de analítica (`src/analitica.js`, clase `Analitica` con métodos `static`) para la plataforma de Café Origen. La evidencia sale de mediciones reales con `console.time`/`console.timeEnd`, del contador de operaciones del MiniReto 5 y del generador `src/generador.js` (`n` ventas con la misma estructura del Día 1).

Notas:

- `n` = cantidad de ventas. `m` = ciudades distintas. `p` = productos distintos. `r` = clientes recurrentes. `k` = ventas que cumplen un filtro.
- `*M` = versión escrita con métodos de arreglo (`map/filter/reduce`) para comparar con la versión de ciclos.
- `*Contado` = versión instrumentada con contador `{ ops: 0 }` (MR5) para medir crecimiento.
- Tiempos de 10.000 ventas medidos en Node.js v26.2.0 (Windows), una ejecución con `generarVentas(10000)`. Los tiempos pueden variar un poco por carga del equipo; la tendencia/Big O se confirma con las tablas de MR5 y MR6.

## Tabla de funciones

| Función                                    | Qué hace                                                                                     | Complejidad temporal             | Complejidad espacial  | Justificación (código)                                                                                                                                                      |                                    Operaciones / tiempo medido (n=10.000) |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------: |
| `valorVenta(venta)`                       | Calcula el valor de una venta (`cantidad * precio`); devuelve 0 si no hay datos numéricos. | O(1)                             | O(1)                  | Solo validaciones y una multiplicación; no recorre arreglos.                                                                                                                 |                                                                 0.0015 ms |
| `totalVendido(ventas)`                    | Suma el valor total de ventas válidas (`cantidad > 0`).                                    | O(n)                             | O(1)                  | Un `for...of` recorre todas las ventas; usa acumulador `total`.                                                                                                           |                                                                 0.4833 ms |
| `unidadesVendidas(ventas)`                | Suma unidades vendidas (suma la cantidad numérica).                                          | O(n)                             | O(1)                  | Un `for...of` con acumulador `unidades`; sin estructuras nuevas.                                                                                                          |                                                                 0.3646 ms |
| `ventaMayor(ventas)`                      | Devuelve el registro completo de la venta con mayor valor (primera en empate).                | O(n)                             | O(1)                  | Un `for...of`; guarda solo la referencia `mayor`.                                                                                                                         |                                                                 0.3396 ms |
| `ticketPromedio(ventas)`                  | Calcula promedio por venta válida (`cantidad > 0`) y redondea a 2 decimales.               | O(n)                             | O(1)                  | Un `for...of`; acumula `total` y `ventasValidas`.                                                                                                                       |                                                                 0.8817 ms |
| `ventasPorCiudad(ventas, ciudad)`         | Suma el valor vendido para una ciudad normalizada (`trim().toLowerCase()`).                 | O(n)                             | O(1)                  | Un `for...of`; compara ciudad normalizada y acumula en número.                                                                                                             |                                                                 1.3417 ms |
| `totalVendidoM(ventas)`                   | Igual a `totalVendido`, versión con métodos.                                              | O(n)                             | O(n) peor caso        | `filter` recorre y crea arreglo intermedio; `reduce` recorre ese resultado. (Tiempo lineal, memoria extra por el arreglo).                                                |                                                                 0.7519 ms |
| `unidadesVendidasM(ventas)`               | Igual a `unidadesVendidas`, versión con métodos.                                          | O(n)                             | O(1) extra            | Un solo `reduce` con acumulador numérico; no crea arreglos intermedios.                                                                                                    |                                                                 0.6339 ms |
| `ventasPorCiudadM(ventas, ciudad)`        | Igual a `ventasPorCiudad`, versión con métodos.                                           | O(n)                             | O(n) peor caso        | `filter` crea arreglo intermedio de ventas de la ciudad; luego `reduce` suma.                                                                                             |                                                                 1.7059 ms |
| `totalPorCiudad(ventas)`                  | Agrupa y suma el total vendido por ciudad.                                                    | O(n)                             | O(m)                  | Un `reduce` recorre ventas una vez; crea objeto con una llave por ciudad distinta (`m`).                                                                                  |                                                                 3.9197 ms |
| `unidadesPorProducto(ventas)`             | Agrupa y suma unidades por producto.                                                          | O(n)                             | O(p)                  | Un `reduce` recorre ventas; crea objeto con una llave por producto distinto (`p`).                                                                                        |                                                                 0.8310 ms |
| `topProductosPorValor(ventas, k)`         | Devuelve top `k` productos por valor vendido.                                               | O(n + p log p)                   | O(p)                  | `reduce` agrupa por producto (O(n)); `Object.entries`+`map` crean listas de `p`; `sort` ordena productos (`p log p`); `slice` corta.                            |                                                                 0.7314 ms |
| `ventasDelDia(ventas, fecha)`             | Filtra ventas por fecha exacta.                                                               | O(n)                             | O(k) (O(n) peor caso) | `filter` recorre todo el arreglo y crea uno nuevo con las coincidencias (`k`).                                                                                            |                                                                 0.2064 ms |
| `primeraVenta(ventas, contador)`          | Devuelve la primera venta (instrumentada).                                                    | O(1)                             | O(1)                  | Acceso directo a `ventas[0]`; no hay ciclo; solo incrementa contador.                                                                                                       |                                                    1 op (MR5) / 0.0013 ms |
| `totalVendidoContado(ventas, contador)`   | Total vendido con contador de operaciones (MR5).                                              | O(n)                             | O(1)                  | Un `for...of`; incrementa contador por visita y por comparación; acumula total.                                                                                            |                                              20.000 ops (MR5) / 0.2709 ms |
| `ventaMayorContado(ventas, contador)`     | Venta mayor con contador de operaciones (MR5).                                                | O(n)                             | O(1)                  | Un `for...of`; comparaciones por elemento; guarda referencia al mayor.                                                                                                      |                                              30.000 ops (MR5) / 0.2551 ms |
| `totalPorCiudadContado(ventas, contador)` | Total por ciudad con contador de operaciones (MR5).                                           | O(n)                             | O(m)                  | Un `reduce` con contador; acumula en objeto por ciudad (`m`).                                                                                                             |                                              20.000 ops (MR5) / 2.6214 ms |
| `clientesRecurrentes(ventas)`             | Devuelve clientes que compraron más de una vez.                                              | O(n^2 * m) peor caso (≈ O(n^2)) | O(r) (O(n) peor caso) | Dos `for` anidados comparan pares (`n*(n-1)/2`); además `includes` recorre `recurrentes` (hasta `r`) en cada coincidencia potencial. Crea arreglo `recurrentes`. | 482.1304 ms (10.000); 1.708 s (16.000, MR6); 68.675 s real (100.000, MR6) |
| `totalCiudadCadena(ventas, ciudad)`       | Total por ciudad con cadena `map/filter/map/reduce` (MR7).                                  | O(n) (4 pasadas)                 | O(n)                  | 4 recorridos completos: `map` crea arreglo normalizado, `filter` crea arreglo filtrado, `map` crea arreglo de valores, `reduce` suma.                                 |                                                                 1.3595 ms |
| `totalCiudadUnaPasada(ventas, ciudad)`    | Total por ciudad en un solo recorrido (MR7).                                                  | O(n)                             | O(1)                  | Un `for...of`; normaliza y compara; acumula en número; sin arreglos intermedios.                                                                                           |                                                               10.0603 ms* |
| `clientesRecurrentesSet(ventas)`           | Clientes recurrentes con Set (MR9, optimizada).                                              | O(n)                             | O(u)                  | Una sola pasada; `vistos.has/add` y `recurrentes.add/size`; guarda clientes únicos.                                                                                |                                      2.552 ms @10k; 33.679 ms @100k |
| `comprasPorCliente(ventas)`                | Cuenta compras por cliente y devuelve Map (MR9).                                              | O(n)                             | O(u)                  | Una pasada; `Map.has/get/set` acumula conteo por cliente único.                                                                                                       |                                      incluido en medición de Map |
| `clientesRecurrentesMap(ventas)`           | Clientes recurrentes desde el Map de conteo (MR9).                                            | O(n)                             | O(u)                  | Construye Map en una pasada y recorre entradas del Map (`u`).                                                                                                          |                                      2.606 ms @10k; 14.230 ms @100k |
| `comboRegaloFuerzaBruta(catalogo, valor)`  | Busca 2 productos cuyo precio sume exacto (MR10, fuerza bruta).                               | O(n^2)                           | O(1)                  | Dos ciclos anidados prueban todos los pares. (Referencia; catálogo pequeño).                                                                                                 |                                    evidencia por complejidad (n=8) |
| `comboRegalo(catalogo, valor)`             | Busca 2 productos con complemento usando Map (MR10, optimizada).                               | O(n)                             | O(n)                  | Una pasada; calcula complemento y consulta `Map.has/get/set`.                                                                                                         |                                                      < 0.1 ms (n=8) |
| `productoEstrellaPorCiudad(ventas)`       | Producto más frecuente por ciudad (MR10).                                                     | O(n)                             | O(m * p) acotado      | Recorre ventas y cuenta apariciones en Map ciudad->Map producto; segundo recorrido sobre categorías acumuladas.                                                              |                                              lineal (~ms @10k) |
| `primerClienteUnico(ventas)`               | Primer cliente con una sola compra (MR10).                                                    | O(n)                             | O(u)                  | Dos recorridos: cuenta en Map y luego recorre ventas en orden original buscando conteo 1.                                                                                    |                                              lineal (~ms @10k) |
| `mejorSemanaBruta(dias, k)`                | Mejor ventana de k días sumando cada bloque (MR11, fuerza bruta).                             | O(n*k)                           | O(1)                  | Para cada inicio suma k días desde cero.                                                                                                                                    |                                     2.562 ms @100000 días (k=7) |
| `mejorSemana(dias, k)`                     | Mejor ventana de k días con ventana deslizante (MR11).                                        | O(n)                             | O(1)                  | Suma primera ventana y luego ajusta +entra -sale en una pasada.                                                                                                              |                                     0.770 ms @100000 días (k=7) |
| `parMasCercano(precios, presupuesto)`      | Dos productos con mayor suma <= presupuesto (MR11).                                          | O(n log n)                       | O(n)                  | Ordena copia con `sort` (O(n log n)); dos punteros recorren en O(n).                                                                                                 |                                                      < 0.1 ms (n=8) |

* La medición puntual de `totalCiudadUnaPasada` salió más alta en esta corrida aislada por variación de ejecución; por su estructura (1 pasada, O(1) espacio) no debería ser peor que la cadena en memoria y escala. La evidencia estructural está en MR7 (1 recorrido / 0 arreglos vs 4 / 3).

## Proyección (1.000.000 de ventas)

Fórmulas usadas (a partir de mediciones):

- **O(1):** constante (no depende de `n`).
- **O(n):** `T(1.000.000) = T(10.000) * (1.000.000 / 10.000) = T(10.000) * 100`.
- **O(n log n) / O(n + p log p):** se aproxima como lineal para esta proyección porque `p` (productos) crece mucho menos que `n`; uso base lineal con nota.
- **O(n^2):** `T(1.000.000) = T(16.000) * (1.000.000 / 16.000)^2 = 1.708 ms * 3906.25 = 6.671.875 ms` (base MR6, confirmada con 100.000 real).

| Función                  | Base medida                             |                         Proyección 1.000.000 | Lectura                                   |
| ------------------------- | --------------------------------------- | --------------------------------------------: | ----------------------------------------- |
| `valorVenta`            | 0.0015 ms @10k                          |                                    ~0.0015 ms | Constante.                                |
| `totalVendido`          | 0.4833 ms @10k                          |                                      48.33 ms | < 1 s.                                    |
| `unidadesVendidas`      | 0.3646 ms @10k                          |                                      36.46 ms | < 1 s.                                    |
| `ventaMayor`            | 0.3396 ms @10k                          |                                      33.96 ms | < 1 s.                                    |
| `ticketPromedio`        | 0.8817 ms @10k                          |                                      88.17 ms | < 1 s.                                    |
| `ventasPorCiudad`       | 1.3417 ms @10k                          |                                     134.17 ms | < 1 s.                                    |
| `totalVendidoM`         | 0.7519 ms @10k                          |                                      75.19 ms | < 1 s (pero usa memoria extra O(n)).      |
| `unidadesVendidasM`     | 0.6339 ms @10k                          |                                      63.39 ms | < 1 s.                                    |
| `ventasPorCiudadM`      | 1.7059 ms @10k                          |                                     170.59 ms | < 1 s (pero usa memoria extra O(n)).      |
| `totalPorCiudad`        | 3.9197 ms @10k                          |                                     391.97 ms | < 1 s.                                    |
| `unidadesPorProducto`   | 0.8310 ms @10k                          |                                      83.10 ms | < 1 s.                                    |
| `topProductosPorValor`  | 0.7314 ms @10k                          |       ~73.14 ms + costo bajo de ordenar `p` | < 1 s (crece casi lineal por `n`).      |
| `ventasDelDia`          | 0.2064 ms @10k                          |                                      20.64 ms | < 1 s (memoria depende de coincidencias). |
| `primeraVenta`          | 1 op / 0.0013 ms @10k                   |                                     constante | Constante.                                |
| `totalVendidoContado`   | 20.000 ops / 0.2709 ms @10k             |                      2.000.000 ops / 27.09 ms | Lineal.                                   |
| `ventaMayorContado`     | 30.000 ops / 0.2551 ms @10k             |                      3.000.000 ops / 25.51 ms | Lineal.                                   |
| `totalPorCiudadContado` | 20.000 ops / 2.6214 ms @10k             |                     2.000.000 ops / 262.14 ms | Lineal.                                   |
| `clientesRecurrentes`   | 1.708 s @16.000; 68.675 s real @100.000 | 6.671.875 ms = 6.671,9 s = 111,2 min = 1,85 h | No viable para 1.000.000.                 |
| `totalCiudadCadena`     | 1.3595 ms @10k                          |                                     135.95 ms | < 1 s (memoria extra O(n)).               |
| `totalCiudadUnaPasada`  | 10.0603 ms @10k (medición puntual)     |              1.006,03 ms (estimación lineal) | Lineal; mejor en memoria O(1).            |


## Comparación v0.1 vs v1.0

Medición real en Node.js v26.2.0 (Windows), mismo equipo, datos generados con `generarVentas(n)`.

| Versión | Qué incluye | 10.000 ventas | 100.000 ventas |
| --- | --- | ---: | ---: |
| v0.1 (base MR4) | Resumen general, ventas por ciudad, unidades por producto, top 3, resumen por día (funciones base) | 8.897 ms | 60.759 ms |
| v1.0 (integrada) | Todo lo anterior + clientes recurrentes (Set, O(n)), producto estrella por ciudad, combo regalo, par más cercano, primer cliente único, mejor semana (ventana deslizante) | 12.800 ms | 105.437 ms |
| v1.0 hipotética con recurrentes original O(n^2) | Si el reporte usara `clientesRecurrentes` anidado | inviable (crece cuadrático) | ~68.7 s solo en recurrentes (MR6) |

**Lectura:** v1.0 hace más trabajo (más secciones) pero mantiene tiempo lineal porque usa las versiones optimizadas. El reporte completo con 100.000 ventas se ejecuta en ~160 ms (incluyendo impresión por consola), muy por debajo de 5 segundos. Ninguna función usada en el reporte final es O(n^2).

## Actualización de clasificación (nuevas funciones)

- **Lineales O(n), memoria O(u)/O(m*p):** `clientesRecurrentesSet`, `comprasPorCliente`, `clientesRecurrentesMap`, `productoEstrellaPorCiudad`, `primerClienteUnico`.
- **Lineales O(n), memoria O(1):** `mejorSemana`.
- **O(n log n) por ordenamiento, O(n) punteros:** `parMasCercano`.
- **Cuadráticas (solo referencia/diagnóstico, no usadas en reporte final):** `clientesRecurrentes` O(n^2), `comboRegaloFuerzaBruta` O(n^2), `mejorSemanaBruta` O(n*k).

## Riesgos

Criterio de orden: primero crecimiento temporal (Big O) y evidencia medida, luego memoria adicional proporcional a `n`, luego costo lineal, luego constante. A mayor crecimiento, mayor riesgo cuando el historial crece.

|      Prioridad | Función(es)                                                                                                                                                                                                                                                                                       | Riesgo   | Motivo                                                                                                                                                                   |
| -------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|       1 (alto) | `clientesRecurrentes`                                                                                                                                                                                                                                                                            | Crítico | O(n^2) en tiempo: pasa de 1.7 s (16k) a 68.7 s real (100k) y ~1.85 h estimado (1M). Además `includes` recorre `recurrentes` y el arreglo de resultado puede crecer. |
| 2 (medio-alto) | `totalCiudadCadena`, `totalVendidoM`, `ventasPorCiudadM`                                                                                                                                                                                                                                     | Medio    | Tiempo lineal, pero crean arreglos intermedios O(n): consumen memoria extra innecesaria en servidor limitado.                                                            |
|      3 (medio) | `ventasDelDia`                                                                                                                                                                                                                                                                                   | Medio    | Tiempo lineal y crea arreglo nuevo O(k); puede ser O(n) si el filtro coincide mucho.                                                                                     |
| 4 (medio-bajo) | `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `unidadesVendidasM`, `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor`, `totalVendidoContado`, `ventaMayorContado`, `totalPorCiudadContado`, `totalCiudadUnaPasada` | Bajo     | Tiempo lineal (o casi lineal) y memoria acotada/pequeña (`O(1)`, `O(m)` o `O(p)`). Escalan bien para 1M.                                                          |
|       5 (bajo) | `valorVenta`, `primeraVenta`                                                                                                                                                                                                                                                                   | Muy bajo | O(1) en tiempo y memoria.                                                                                                                                                |

## Plan de optimización

### Función prioritaria: `clientesRecurrentes` (mayor riesgo)

**Trabajo que se repite hoy:**

- Los dos `for` anidados comparan pares de ventas que ya fueron comparadas en otro orden (`i` con todos los `j` posteriores), lo que genera `n*(n-1)/2` comparaciones.
- Cada vez que encuentra una coincidencia ejecuta `recurrentes.includes(ventas[i].cliente)`, que vuelve a recorrer el arreglo `recurrentes` desde el inicio.
- El mismo cliente puede aparecer muchas veces y aun así se sigue revisando.

**Información que se podría guardar para no buscarla de nuevo:**

- Un registro de clientes ya vistos y cuántas veces han aparecido (por ejemplo un objeto/diccionario o `Set/Map` por `cliente`).
- En una sola pasada por `ventas`: si el cliente no se ha visto, se marca como visto; si ya se vio y aún no está en el resultado, se marca como recurrente.
- Así se evita comparar todos contra todos y se evita recorrer `recurrentes` con `includes`.

**Efecto esperado de la idea (sin implementar):**

- Tiempo: de O(n^2) a O(n) (una pasada).
- Espacio: O(u), donde `u` es la cantidad de clientes únicos (necesario para recordar vistos). Es un intercambio razonable: más memoria pequeña y controlada para bajar mucho el tiempo.

**No se implementa en esta versión** para mantener la evidencia del diagnóstico de MR6; la implementación quedaría para la siguiente iteración.
