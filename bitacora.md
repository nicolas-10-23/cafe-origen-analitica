# Bitácora: Cafe Origen Analítica

## DÍA 1

### MINIRETO 1

### 1. Cómo empecé

Creé la carpeta `cafe-origen-analitica` dentro de `Algorithms-2`, donde venía dejando el trabajo por semana. Al principio se trabajó en un repositorio en conjunto con los otros proyectos de la materia. No me fijé bien al configurar los permisos y aparecieron colaboradores que no correspondían; además, el historial se desordenó por las versiones que se subían desde distintos lugares. Como las indicaciones pedían un repositorio por semana, separé lo que estaba en `Algorithms-2` y dejé cada proyecto en su repositorio respectivo. Cafe Origen Analítica quedó en el suyo, con su propio historial y separado de los demás trabajos.

También dejé `src/analitica.js` vacío. Es mi espacio para el análisis posterior; preferí no poner código todavía para no mezclar las decisiones de limpieza con los datos crudos.

### 2. Los datos tal como vinieron

Puse las 12 ventas en `src/datos.js` como un arreglo de objetos llamado `ventas`. La tabla traía errores y los dejé exactamente como estaban. Mi decisión fue no limpiar nada en este archivo: la limpieza será una decisión mía, no un accidente. Así siempre puedo volver al dato original y explicar después qué cambié y por qué.

Al final exporté con `module.exports = { ventas }`. Me costó un poco entender si debía exportar el arreglo directo o un objeto con el arreglo adentro; escogí el objeto para poder importar con `require('./datos.js')` y leer `datos.ventas`.

### 3. Diccionario de datos

Revisé la tabla campo por campo y escribí esto para no olvidarme de qué significa cada cosa:

| Propiedad    | Tipo en JavaScript | Significado para mí                                                                                                                                                 |
| ------------ | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`       | `number`         | Número de la venta, del 1 al 12. Me sirve para identificar cada fila.                                                                                               |
| `fecha`    | `string`         | Fecha de la venta en texto, con formato `AAAA-MM-DD`. Es texto, no un objeto de fecha.                                                                             |
| `cliente`  | `string`         | Código del cliente, como `C01` o `C08`. Es texto aunque tenga números, porque empieza con `C`.                                                               |
| `producto` | `string`         | Nombre de lo que vendimos: granos (`Origen Huila 500 g`, `Origen Nariño 250 g`, `Origen Sierra 500 g`) o utensilios (`Prensa francesa`, `Molino manual`). |
| `ciudad`   | `string`         | Ciudad donde se hizo la venta. La dejo con las mayúsculas y tildes tal como venían en la tabla.                                                                    |
| `cantidad` | `number`         | Unidades vendidas de ese producto en esa venta.                                                                                                                      |
| `precio`   | `number`         | Precio unitario en pesos colombianos, escrito sin puntos ni comas (por ejemplo `42000`).                                                                           |

### 4. Explorar los datos

En `src/explorar.js` importé las ventas y preparé cuatro funciones pequeñas: una para contar los registros, una para mostrar el primero, una para el último y una para mirar la propiedad `producto` del índice 4. Después imprimí la tabla completa con `console.table`.

Al ejecutar `node src/explorar.js` me salieron 12 registros; el primero es la venta 1 (`Origen Huila 500 g`, Medellín, 2 unidades) y el último es la venta 12 (`Origen Nariño 250 g`, Bogotá, 3 unidades). En el índice 4 aparece `Origen Sierra 500 g`, que es la venta con `id` 5. La tabla completa me permitió ver de un vistazo los problemas que describo abajo.

### 5. Casos borde detectados

Revisé la tabla con calma, sobre todo las ciudades, las cantidades y los clientes. Estos son los tres problemas que encontré y qué decidí hacer con cada uno:

1. **Ciudad escrita en minúsculas.** En la venta 5 dice `medellín`, mientras que en las ventas 1, 4 y 11 dice `Medellín`. Si lo dejo así, un conteo por ciudad va a separar Medellín en dos grupos. **Decisión:** no tocar `datos.js`; cuando haga la limpieza voy a normalizar la ciudad a `Medellín` en una copia de los datos, para que cuente como una sola ciudad.
2. **Cantidad en cero.** La venta 8 (cliente `C06`, `Origen Huila 500 g` en Cali, precio `42000`) tiene `cantidad: 0`. Es una venta que no suma unidades ni ingresos. **Decisión:** conservar el cero porque es el dato que venía; en el análisis la marco como venta no facturable y la excluyo del total de ingresos y unidades. No la voy a cambiar por 1 porque sería inventar información.
3. **Cliente sin compra efectiva.** El cliente `C06` aparece una sola vez y justo en esa venta de cantidad 0, así que para mí es un cliente que no compró nada. **Decisión:** dejar el registro en `datos.js`, pero no contar a `C06` dentro de los clientes activos cuando calcule métricas. Además, los códigos son solo llaves: no tengo nombres ni otros datos del cliente, así que no voy a unir códigos distintos por parecerse.

Como nota aparte, el cliente `C01` aparece tres veces y eso **no** lo trato como un error: es un cliente recurrente, así que no lo voy a deduplicar.

### 6. Problemas que tuve y cómo los solucioné

Para mostrar ventas en el indice 4 al principio imprimía el objeto completo; lo cambié para mostrar solo la propiedad `producto`, que es lo que pedían.

Puse `console.table` al principio y los mensajes puntuales quedaban abajo. Lo moví al final para que primero salga lo que pedí y luego la tabla completa como comprobación.

### MINIRETO 2

### 1. Plan en pseudocódigo (escrito antes de programar)

Decidí no usar clases: son funciones puras, reciben el arreglo y devuelven un valor. Todas usan `for...of`, condicionales y `valorVenta` cuando necesitan el valor de una venta. No uso `map`, `filter` ni `reduce`.

```
valorVenta(venta):
  si venta no existe -> devolver 0
  si cantidad o precio no son números -> devolver 0
  devolver cantidad * precio

totalVendido(ventas):
  total = 0
  para venta de ventas:
    si venta existe y venta.cantidad > 0:
      total = total + valorVenta(venta)
  devolver total

unidadesVendidas(ventas):
  unidades = 0
  para venta de ventas:
    si venta existe y venta.cantidad es número:
      unidades = unidades + venta.cantidad
  devolver unidades

ventaMayor(ventas):
  mayor = null
  para venta de ventas:
    si venta existe y venta.cantidad > 0 y (mayor == null o valorVenta(venta) > valorVenta(mayor)):
      mayor = venta
  devolver mayor

ticketPromedio(ventas):
  total = 0
  ventasValidas = 0
  para venta de ventas:
    si venta existe y venta.cantidad > 0:
      total = total + valorVenta(venta)
      ventasValidas = ventasValidas + 1
  si ventasValidas == 0 -> devolver 0
  devolver Math.round((total / ventasValidas) * 100) / 100

ventasPorCiudad(ventas, ciudad):
  si ciudad no es texto -> devolver 0
  ciudadObjetivo = ciudad.trim().toLowerCase()
  total = 0
  para venta de ventas:
    si venta existe y venta.ciudad es texto y venta.ciudad.trim().toLowerCase() == ciudadObjetivo:
      total = total + valorVenta(venta)
  devolver total
```

Decisiones que consulté y quedaron así:

- `totalVendido` salta la venta con cantidad 0 con un `if`; por eso la venta 8 no suma.
- `unidadesVendidas` suma la cantidad tal cual, sin filtrar; la venta 8 suma 0 de todas formas.
- `ventaMayor` también ignora cantidad 0 y, si hay empate, devuelve la primera que encontró.
- `ticketPromedio` cuenta solo ventas con cantidad > 0 y redondea con `Math.round` a 2 decimales.
- `ventasPorCiudad` normaliza los dos lados con `trim().toLowerCase()`, así `"medellín "` cuenta como `Medellín`.
- `valorVenta` devuelve 0 si no llega registro, para no fallar.

### 2. Comportamiento con arreglo vacío (documentado)

| Función             | Devuelve con `[]` | Razón                                                                      |
| -------------------- | ------------------- | --------------------------------------------------------------------------- |
| `valorVenta`       | `0`               | No recibe arreglo, pero un registro inexistente no debe romper el cálculo. |
| `totalVendido`     | `0`               | El acumulador empieza en 0 y no hay filas que sumar.                        |
| `unidadesVendidas` | `0`               | El contador de unidades empieza en 0.                                       |
| `ventaMayor`       | `null`            | No hay registro que devolver.                                               |
| `ticketPromedio`   | `0`               | No hay ventas válidas; evita dividir entre 0 y devolver `NaN`.           |
| `ventasPorCiudad`  | `0`               | No hay filas que coincidan con la ciudad.                                   |

### 3. Trazas manuales

Traza de `totalVendido` sobre las primeras filas y la venta 8:

| Paso | Venta | Cálculo con `valorVenta` | Total acumulado |
| ---- | ----- | --------------------------- | --------------- |
| 1    | id 1  | 2 × 42000 = 84000          | 84000           |
| 2    | id 2  | 1 × 26000 = 26000          | 110000          |
| 3    | id 8  | cantidad 0, se salta        | 110000          |

Con las 12 filas el resultado manual es 985000, igual al del programa.

Traza de `ventaMayor` sobre las filas que cambian el máximo:

| Paso | Venta | Valor                | Mayor antes   | Mayor después |
| ---- | ----- | -------------------- | ------------- | -------------- |
| 1    | id 3  | 1 × 95000 = 95000   | `null`      | id 3           |
| 2    | id 5  | 3 × 45000 = 135000  | id 3 (95000)  | id 5           |
| 3    | id 7  | 1 × 120000 = 120000 | id 5 (135000) | id 5           |
| 4    | id 10 | 4 × 42000 = 168000  | id 5 (135000) | id 10          |

Resultado manual: registro completo de la venta 10, en Pereira, por 168000. Coincide con el programa.

Nota del ticket: se descarta la venta 8, entonces el denominador es 11 y no 12: 985000 / 11 = 89545.4545..., redondeado a 89545.45.

### 4. Pruebas ejecutadas (tres entradas)

Ejecuté `node -e` con la muestra completa, `[ventas[0]]` y `[]`. Salida real:

```text
completa:
  totalVendido: 985000
  unidadesVendidas: 21
  ventaMayor: { id: 10, ciudad: "Pereira", cantidad: 4, precio: 42000 }
  ticketPromedio: 89545.45
  ventasPorCiudad("medellín "): 356000

un elemento:
  totalVendido: 84000
  unidadesVendidas: 2
  ventaMayor: { id: 1, ciudad: "Medellín", cantidad: 2, precio: 42000 }
  ticketPromedio: 84000
  ventasPorCiudad("Medellín"): 84000

arreglo vacío:
  totalVendido: 0
  unidadesVendidas: 0
  ventaMayor: null
  ticketPromedio: 0
  ventasPorCiudad("Medellín"): 0

valorVenta:
  ventas[0]: 84000
  ventas[7] (cantidad 0): 0
  undefined: 0
```

No hubo `NaN` ni errores en ninguna de las tres entradas. `src/explorar.js` quedó igual porque este minireto solo pide los indicadores.

### MINIRETO 3

### 1. Qué pedía el minireto

Reescribir indicadores con `map`, `filter` y `reduce`, demostrar que dan el mismo resultado que los ciclos, y construir agrupaciones/rankings con objetos como diccionarios y ordenamiento con criterio.

### 2. Versiones con métodos y verificación

Creé `totalVendidoM`, `unidadesVendidasM` y `ventasPorCiudadM` en `src/analitica.js` usando métodos de arreglo, con la misma regla de negocio que las versiones con ciclo.

Para comprobarlo hice `src/verificar.js`: importa las mismas `ventas` y la clase `Analitica`, arma pares `[nombre, resultadoCiclo, resultadoMetodo]` llamando ambas versiones con los mismos datos y argumentos (incluido `"medellín "`), recorre los pares y compara con `===`. Si son idénticos imprime `OK`, si no `DIFERENTE`.

### 3. Agrupaciones y ranking

- `totalPorCiudad(ventas)`: devuelve un objeto diccionario con el total por ciudad. Solo cuenta ventas con `cantidad > 0` y normaliza con `trim().toLowerCase()` para agrupar; la clave se guarda con nombre canónico (`Medellín`, `Bogotá`, `Cali`, `Pereira`) para que “Bogotá” y “Bogotá ” quedaran en el mismo grupo.
- `unidadesPorProducto(ventas)`: agrupa por `producto.trim()` y suma la cantidad cuando es número (misma lógica que `unidadesVendidas`).
- `topProductosPorValor(ventas, k)`: suma `valorVenta` por producto contando solo ventas con `cantidad > 0`, convierte el diccionario con `Object.entries`, transforma con `map` a `{ producto, valor }`, copia con operador de propagación `[...lista]`, ordena de mayor a menor con `sort((a, b) => b.valor - a.valor)` y corta con `slice(0, k)`. Si `k` es mayor que la cantidad de productos, devuelve los disponibles.

Resultados con la muestra completa:

```text
totalPorCiudad: { 'Medellín': 356000, 'Bogotá': 276000, Cali: 185000, Pereira: 168000 }
topProductosPorValor(ventas, 3): [
  { producto: 'Origen Huila 500 g', valor: 294000 },
  { producto: 'Origen Sierra 500 g', valor: 225000 },
  { producto: 'Prensa francesa', valor: 190000 }
]
```

También comprobé vacio `[]` y un solo elemento: no hubo `NaN` y devolvieron `0`, `{}` o `[]` según el caso.

### 4. Las cinco preguntas por función

| Función                 | ¿Qué recorro?                                                   | ¿Qué filtro?                                                                                | ¿Qué transformo?                                                           | ¿Qué acumulo?                                                          | ¿Cómo agrupo?                                                         |
| ------------------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `totalVendidoM`        | El arreglo `ventas`.                                            | Ventas que existen y tienen `cantidad > 0`.                                                 | Cada venta a su valor con `valorVenta(venta)`.                             | Un número `total` (reduce, inicial `0`).                            | No agrupa.                                                              |
| `unidadesVendidasM`    | El arreglo `ventas`.                                            | Ventas que existen y cuya `cantidad` es número.                                            | No transforma el registro; toma `venta.cantidad`.                          | Un número `unidades` (reduce, inicial `0`).                         | No agrupa.                                                              |
| `ventasPorCiudadM`     | El arreglo `ventas`.                                            | Ciudad string que, normalizada con `trim().toLowerCase()`, coincide con la ciudad objetivo. | Cada venta filtrada a su valor con `valorVenta(venta)`.                    | Un número `total` (reduce, inicial `0`).                            | No agrupa en objeto; filtra por una ciudad.                             |
| `totalPorCiudad`       | El arreglo `ventas`.                                            | Ventas válidas (`cantidad > 0`) con `ciudad` string.                                     | La ciudad a clave normalizada/canónica.                                     | Un objeto diccionario `{ciudad: total}` (reduce, inicial `{}`).      | Por ciudad normalizada, acumulando `valorVenta`.                      |
| `unidadesPorProducto`  | El arreglo `ventas`.                                            | Ventas con `producto` string y `cantidad` number.                                         | El producto a clave con `trim()`.                                          | Un objeto diccionario `{producto: unidades}` (reduce, inicial `{}`). | Por producto, acumulando `cantidad`.                                  |
| `topProductosPorValor` | `ventas`, luego `Object.entries(totales)` y la lista mapeada. | Ventas válidas (`cantidad > 0`) con `producto` string.                                   | Diccionario -> pares `[producto, valor]` -> objetos `{producto, valor}`. | Un diccionario de totales y luego una lista ordenada.                    | Por producto sumando `valorVenta`; después ordena y corta top `k`. |

### 5. Problemas, decisiones y experiencias

**Uso de `static`:** quise evitar importar muchas funciones sueltas, así que agrupé todo en `class Analitica` con métodos `static`. Busqué cómo funcionaba: `static` permite llamar el método directo en la clase (`Analitica.totalVendido(...)`) sin crear una instancia con `new`. También sirve porque aquí no hay estado que guardar; cada método recibe datos y devuelve un resultado. Lo dejé documentado para no mezclar `static` con métodos de instancia.

**Copia antes de ordenar:** `sort` muta el arreglo donde se ejecuta. Para no modificar nada, primero armé `lista` y luego devolví `[...lista].sort(...).slice(0, k)`; el spread que es el ... copia antes de ordenar. Verifiqué que `ventas` conservara su orden original después de llamar las funciones.

**Normalización de ciudad:** decidí comparar con `trim().toLowerCase()` pero guardar la clave con nombre canónico (`Medellín`, `Bogotá`, `Cali`, `Pereira`) para que el resultado quedara limpio y sin grupos duplicados.

**`k` mayor al total de productos:** confirmé que `slice(0, k)` devuelve los elementos disponibles sin error, así que no hace falta un caso especial.

**Comprobaciones:** ejecuté `node --check` en `src/analitica.js` y `src/verificar.js`, corrí `node src/verificar.js` y probé muestra completa, un elemento y arreglo vacío. No hubo `NaN`.

### MINIRETO 4

### 1. Qué pedía el minireto

Integrar las funciones en un reporte legible por consola, agregar `ventasDelDia`, reproducir/documentar dos errores reportados por la gerente y dejar la versión v0.1 ejecutable.

### 2. Implementación del reporte

- Agregué `ventasDelDia(ventas, fecha)` en `src/analitica.js`: compara la fecha de forma exacta (`venta.fecha === fecha`) y devuelve un arreglo nuevo con las ventas de ese día; si la fecha no es string o no hay coincidencias, devuelve `[]`.
- Creé `src/reporte.js`: importa `ventas` y `Analitica`, da formato en pesos con `toLocaleString("es-CO")` y muestra cuatro secciones: resumen general, ventas por ciudad, unidades por producto y top 3 productos por valor.
- Para el resumen por día usé `mostrarResumenDia(ventas, fecha)`: calcula indicadores con las funciones existentes sobre el resultado de `ventasDelDia`. Probé un día con ventas (`2026-09-04`) y un día sin ventas (`2026-09-07`). Cuando no hay ventas muestra mensaje claro y valores en 0.

### 3. Depuración de errores reportados

#### Error 1: Bogotá aparecía dos veces

- **Síntoma:** en una versión preliminar, Bogotá salía como dos grupos distintos en el reporte por ciudad.
- **Entrada que lo produce:** registros con `ciudad: "Bogotá"` y un caso con espacio/variación como `"Bogotá "` (o diferencia de escritura normalizable).
- **Hipótesis:** se estaba agrupando por el string crudo, sin normalizar.
- **Prueba realizada:** ejecuté `node -e "const {ventas}=require('./src/datos.js'); const A=require('./src/analitica.js'); console.log(A.totalPorCiudad(ventas));"` y obtuve una sola clave para Bogotá: `{ 'Medellín': 356000, 'Bogotá': 276000, Cali: 185000, Pereira: 168000 }`.
- **Causa:** agrupar por texto sin limpiar espacios/mayúsculas genera claves distintas para la misma ciudad.
- **Corrección:** normalizar con `trim().toLowerCase()` y mapear a nombre (`Medellín`, `Bogotá`, `Cali`, `Pereira`) en `totalPorCiudad`.

#### Error 2: ticket promedio daba NaN en un día sin ventas

- **Síntoma:** al filtrar un día sin ventas, el ticket promedio daba `NaN`.
- **Entrada que lo produce:** `Analitica.ticketPromedio(Analitica.ventasDelDia(ventas, "2026-09-07"))`, es decir, un arreglo vacío.
- **Hipótesis:** se estaba dividiendo el total entre 0 cuando no había ventas válidas.
- **Prueba realizada:** ejecuté `node -e "const {ventas}=require('./src/datos.js'); const A=require('./src/analitica.js'); console.log(A.ventasDelDia(ventas,'2026-09-07')); console.log(A.ticketPromedio(A.ventasDelDia(ventas,'2026-09-07')));"` y obtuve `[]` y `0`.
- **Causa:** división por cero cuando `ventasValidas` es 0.
- **Corrección:** guardar `if (ventasValidas === 0) { return 0; }` antes de dividir en `ticketPromedio`; el reporte además muestra mensaje claro para día sin ventas.

### 4. Comprobaciones, problemas y decisiones

- **Comprobaciones:** ejecuté `node --check src/analitica.js` y `node --check src/reporte.js` (sin errores de sintaxis), `node src/reporte.js` (cuatro secciones, día `2026-09-04` con ventas y `2026-09-07` sin ventas con valores en 0, sin `NaN`/`undefined`/duplicados) y `node src/verificar.js` (siguió en `OK`).
- **Decisión de fechas:** usé fechas que ya existen en `datos.js` (`2026-09-04` con ventas) y una que no existe (`2026-09-07`) para no inventar ni modificar datos crudos.
- **Decisión de formato:** mostré valores en pesos con `toLocaleString("es-CO")` y un prefijo `$` para que el reporte se lea como informe.
- **Decisión de diseño:** `ventasDelDia` solo filtra por fecha exacta y devuelve arreglo; el reporte reutiliza las funciones de `Analitica` en vez de recalcular lógica.
- **Experiencia/problema:** al principio no tenía claro qué era exactamente “ticket promedio”; confirmé que es el promedio por venta válida (`total / ventasValidas`), no una factura. También usé pruebas rápidas con `node -e` para reproducir los errores reportados sin crear archivos temporales.

## DÍA 2

### MINIRETO 5

### 1. Qué pedía el minireto

Construir un generador de ventas realistas de tamaño `n`, crear versiones instrumentadas para contar operaciones básicas y medir cómo crece el trabajo cuando crecen los datos.

### 2. Generador de datos

Creé `src/generador.js` con `generarVentas(n)`, que devuelve un arreglo de `n` ventas con la misma estructura del Día 1: `id`, `fecha`, `cliente`, `producto`, `ciudad`, `cantidad`, `precio`.

- Usé listas fijas de productos, ciudades, fechas y precios.
- Dejé productos y precios pareados para que cada producto tenga su precio correcto.
- El cliente se elige al azar entre `1` y `Math.max(1, Math.floor(n / 3))` clientes distintos (`C1`, `C2`, etc.).
- La cantidad se genera con `Math.floor(Math.random() * 5) + 1`, o sea entre 1 y 5.
- `producto`, `ciudad` y `fecha` se eligen al azar con `Math.random()` y `Math.floor()`.

### 3. Regla para contar operaciones

Usé un objeto contador por referencia: `contador = { ops: 0 }`. La regla fue:

- sumar `1` por cada elemento visitado del arreglo;
- sumar `1` por cada comparación/decisión importante (`if`).

No conté operaciones internas de JavaScript; la idea fue medir el crecimiento con una regla simple y consistente en todas las funciones.

### 4. Predicción antes de medir

Si `n` se multiplica por 10:

| Función                  | Predicción | Por qué                                                 |
| ------------------------- | ----------- | -------------------------------------------------------- |
| `primeraVenta`          | x1          | Solo mira la primera posición, no recorre el arreglo.   |
| `totalVendidoContado`   | x10         | Recorre todas las ventas una vez.                        |
| `ventaMayorContado`     | x10         | También recorre todas las ventas una vez.               |
| `totalPorCiudadContado` | x10         | Recorre todas las ventas una vez y acumula en un objeto. |

Esperaba crecimiento constante O(1) para la primera y lineal O(n) para las otras tres.

### 5. Medición real

Ejecuté `node src/medir.js` con `n = 100, 1000, 10000, 100000`.

```text
┌─────────┬────────┬──────────────┬──────────────┬────────────┬────────────────┐
│ (index) │ n      │ primeraVenta │ totalVendido │ ventaMayor │ totalPorCiudad │
├─────────┼────────┼──────────────┼──────────────┼────────────┼────────────────┤
│ 0       │ 100    │ 1            │ 200          │ 300        │ 200            │
│ 1       │ 1000   │ 1            │ 2000         │ 3000       │ 2000           │
│ 2       │ 10000  │ 1            │ 20000        │ 30000      │ 20000          │
│ 3       │ 100000 │ 1            │ 200000       │ 300000     │ 200000         │
└─────────┴────────┴──────────────┴──────────────┴────────────┴────────────────┘
```

### 6. Comparación y clasificación Big O

| Función                                    | Resultado al multiplicar n x10 | Clasificación | Justificación                                                                                                                                    |
| ------------------------------------------- | ------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `primeraVenta(ventas, contador)`          | 1, 1, 1, 1 (x1)                | O(1)           | Hace un acceso directo a `ventas[0]`; no usa ciclo ni depende de `n`.                                                                         |
| `totalVendidoContado(ventas, contador)`   | 200, 2000, 20000, 200000 (x10) | O(n)           | Tiene un solo `for...of` que visita cada venta una vez; las operaciones crecen proporcionalmente a `n`.                                       |
| `ventaMayorContado(ventas, contador)`     | 300, 3000, 30000, 300000 (x10) | O(n)           | También recorre una sola vez el arreglo; tiene una comparación extra cuando la venta es válida, por eso da más ops, pero sigue creciendo x10. |
| `totalPorCiudadContado(ventas, contador)` | 200, 2000, 20000, 200000 (x10) | O(n)           | Usa un solo `reduce` sobre `ventas`; acumula en objeto por clave, sin bucles anidados.                                                        |

Las predicciones coincidieron con la medición: las lineales crecieron aproximadamente 10 veces cuando `n` creció 10 veces, y la constante no creció.

### 7. Problemas, decisiones y experiencias

- **Precio por producto:** decidí parear producto y precio en el mismo objeto para no generar combinaciones raras (por ejemplo un producto con el precio de otro).
- **Conteo de operaciones:** al principio podía contar casi todo, pero eso haría la regla confusa. Decidí contar solo visitas y comparaciones principales para que la medición fuera fácil de comparar.
- **Por qué no O(n²):** revisé que ninguna función instrumentada tuviera un ciclo dentro de otro; todas hacen un solo recorrido, por eso no aparecieron saltos x100.
- **Uso del Math.random:** `Math.random()` hace que los datos cambien en cada ejecución, pero la cantidad de operaciones no cambia porque depende de `n` y del recorrido, no de los valores aleatorios.

### MINIRETO 6

### 1. Qué pedía el minireto

Diagnosticar una función que encuentra clientes recurrentes (los que compraron más de una vez). La función del compañero usa ciclos anidados e `includes`; con pocos datos funciona, pero con historial anual se pone lenta. Tocaba entender por qué, medirlo y estimar qué pasaría con volúmenes más grandes.

### 2. Función agregada al motor

Agregué `clientesRecurrentes(ventas)` en `src/analitica.js` como método `static`, dejando la misma lógica que escribió "el compañero" (sin optimizarla), porque el objetivo era diagnosticarla:

```js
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
```

La dejé en el motor para seguir el mismo patrón de los otros miniretos (una sola clase `Analitica` con métodos `static` puros).

### 3. Verificación con los datos del Día 1

Probé la función con las tres entradas que venimos usando:

```text
Analitica.clientesRecurrentes(ventas)      -> [ 'C01', 'C02', 'C03' ]
Analitica.clientesRecurrentes([ventas[0]]) -> []
Analitica.clientesRecurrentes([])           -> []
```

Con los 12 datos del Día 1 devolvió `C01`, `C02` y `C03`, que son los clientes que aparecen más de una vez. Con un solo elemento y con arreglo vacío devolvió `[]`, sin errores ni `NaN`.

### 4. Traza manual con 5 ventas

Usé este arreglo pequeño para contar las comparaciones reales:

```js
[
  { cliente: "C01" }, // i=0
  { cliente: "C02" }, // i=1
  { cliente: "C01" }, // i=2
  { cliente: "C03" }, // i=3
  { cliente: "C02" }, // i=4
]
```

Conté como comparación cada vez que se evalúa `ventas[i].cliente === ventas[j].cliente`:

| #  | i (cliente) | j (cliente) | ¿Son iguales? | `includes` sobre `recurrentes` | `recurrentes` antes | Acción    |
| -- | ----------- | ----------- | -------------- | ---------------------------------- | --------------------- | ---------- |
| 1  | 0 (C01)     | 1 (C02)     | no             | no se llega a agregar              | []                    | ninguna    |
| 2  | 0 (C01)     | 2 (C01)     | sí            | false                              | []                    | agrega C01 |
| 3  | 0 (C01)     | 3 (C03)     | no             | no agrega                          | ["C01"]               | ninguna    |
| 4  | 0 (C01)     | 4 (C02)     | no             | no agrega                          | ["C01"]               | ninguna    |
| 5  | 1 (C02)     | 2 (C01)     | no             | no agrega                          | ["C01"]               | ninguna    |
| 6  | 1 (C02)     | 3 (C03)     | no             | no agrega                          | ["C01"]               | ninguna    |
| 7  | 1 (C02)     | 4 (C02)     | sí            | false                              | ["C01"]               | agrega C02 |
| 8  | 2 (C01)     | 3 (C03)     | no             | no agrega                          | ["C01","C02"]         | ninguna    |
| 9  | 2 (C01)     | 4 (C02)     | no             | no agrega                          | ["C01","C02"]         | ninguna    |
| 10 | 3 (C03)     | 4 (C02)     | no             | no agrega                          | ["C01","C02"]         | ninguna    |

Resultado: `["C01", "C02"]`. Total de comparaciones de clientes: **10**.

**Generalización:** el ciclo externo toma cada posición `i` y el interno la compara con todas las que vienen después (`j = i + 1`). Eso da:

`(n - 1) + (n - 2) + ... + 1 = n * (n - 1) / 2`

Para `n = 5`: `5 * 4 / 2 = 10`, que coincide con la traza. Cuando `n` crece, esta cantidad crece de forma cuadrática.

### 5. Medición de tiempo

Para medir usé el generador del MiniReto 5 (`generarVentas(n)`) y creé `src/medir-recurrentes.js` con `console.time` / `console.timeEnd`.

|      n | Tiempo medido | Qué pasó al duplicar n |
| -----: | ------------: | ------------------------ |
|  1.000 |     19.858 ms | base                     |
|  2.000 |     33.118 ms | x1.67 respecto a 1.000   |
|  4.000 |     81.600 ms | x2.46 respecto a 2.000   |
|  8.000 |    452.168 ms | x5.54 respecto a 4.000   |
| 16.000 |       1.708 s | x3.78 respecto a 8.000   |

Los tiempos no salen exactos por el ruido normal de ejecución (carga del equipo, motor de JS, etc.), pero la tendencia se ve clara: al duplicar `n`, el tiempo sube aproximadamente por cuatro.

### 6. Análisis de complejidad

La función tiene dos ciclos anidados: por cada venta el segundo ciclo vuelve a recorrer las ventas siguientes. Eso produce `n * (n - 1) / 2` comparaciones, que en notación Big O se simplifica a **O(n²)**.

La relación con la tabla es esta: si `n` se duplica, `n²` se multiplica por `2² = 4`. Por eso el tiempo no se duplica, sino que tiende a cuadruplicarse. Esa es la señal típica de un crecimiento cuadrático.

### 7. Estimación para 100.000 y 1.000.000

Usé la medición real de `n = 16.000` (`1.708 ms = 1.708 s`) y la regla cuadrática:

`T(n) = T(16.000) * (n / 16.000)^2`

| n objetivo | Cálculo                                                | Estimación                                       |
| ---------: | ------------------------------------------------------- | ------------------------------------------------- |
|    100.000 | 1.708 ms * (100.000 / 16.000)^2 = 1.708 ms * 39.0625    | 66.718,75 ms = 66,72 s = 1,11 min                 |
|  1.000.000 | 1.708 ms * (1.000.000 / 16.000)^2 = 1.708 ms * 3.906,25 | 6.671.875 ms = 6.671,9 s = 111,2 min = 1,85 horas |

La estimación de 100.000 fue menor a 2 minutos, así que la ejecuté para comprobar:

```text
clientesRecurrentes n=100000: 1:08.675 (m:ss.mmm)
recurrentes: 26685
```

El resultado real fue `68,675 s`, muy cerca de la estimación (`66,72 s`). Eso confirma que el crecimiento cuadrático explica bien el comportamiento.

### 8. Costo oculto: `includes`

Además de los dos ciclos, la función usa `recurrentes.includes(ventas[i].cliente)`. `includes` no es gratis: también recorre el arreglo `recurrentes` buscando el cliente.

En el peor caso (muchos clientes distintos y casi todos recurrentes), `recurrentes` crece y cada `includes` puede revisar más elementos. Eso significa que la comparación principal ya cuesta O(n²) por los ciclos, y encima se suma el trabajo de `includes` sobre una lista que también puede crecer. En ese peor caso el costo real puede acercarse a algo peor que O(n²) (por ejemplo O(n² * m), donde `m` es el tamaño de `recurrentes`).

Por eso esta función se vuelve pesada no solo por los ciclos anidados, sino también por la búsqueda repetida dentro de `recurrentes`.

### 9. Conclusión para la gerente

El reporte se pone lento porque, para revisar el historial, el sistema compara cada compra con muchas otras compras del mismo archivo. Cuando el historial crece un poco, la cantidad de comparaciones crece mucho más rápido. Con pocos datos parece instantáneo, pero con 100.000 ventas ya tarda alrededor de un minuto y con 1.000.000 podría tardar cerca de dos horas. No es un fallo del computador: es la forma en que está hecha la búsqueda, que se vuelve cada vez más costosa a medida que aumenta el historial.

### 10. Problemas, decisiones y experiencias

- **No optimizar la función:** dejé la lógica original con ciclos anidados e `includes` porque el reto pedía diagnosticarla, no arreglarla.
- **Qué conté como comparación:** en la traza conté la comparación visible `ventas[i].cliente === ventas[j].cliente`; dejé `includes` como costo oculto aparte para no mezclar las dos cosas.
- **Ruido en la medición:** los tiempos no dieron exactamente x4 en cada salto; aun así la tendencia cuadrática se vio clara y la comprobación con 100.000 salió cerca de la estimación.
- **Ejecución de 100.000:** solo la ejecuté porque la estimación daba 1,11 minutos, o sea menos de 2 minutos. No ejecuté 1.000.000 porque la estimación daba cerca de 1,85 horas.
- **Script de medición:** creé `src/medir-recurrentes.js` para que la medición quede reproducible, igual que hicimos con `src/medir.js` en el MiniReto 5.

### MINIRETO 7

### 1. Qué pedía el minireto

Revisar una función que calcula el total por ciudad encadenando varios métodos. El código se lee bien, pero el líder preguntó cuántas veces se recorre el arreglo y cuántos arreglos nuevos se crean, porque la plataforma va a correr en un servidor con memoria limitada.

El objetivo fue comparar una versión encadenada con una de una sola pasada, mirar tiempo y espacio, y clasificar la memoria que usan las funciones del motor.

### 2. Las dos versiones

Agregué las dos en `src/analitica.js` como métodos `static`, con la misma regla de `ventasPorCiudad`: normalizar ciudad con `trim().toLowerCase()`, ignorar ciudades que no sean texto y sumar `valorVenta` (si la cantidad es 0, ese valor suma 0, igual que la función original).

**Versión encadenada (`totalCiudadCadena`):**

```js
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
```

**Versión de una sola pasada (`totalCiudadUnaPasada`):**

```js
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
```

La encadenada usa `map`, `filter`, `map` y `reduce` como pedía el reto. La de una pasada usa un solo `for...of` y no crea arreglos intermedios.

### 3. Comprobación con 10.000 ventas

Generé 10.000 ventas con `generarVentas(10000)` y comparé ambas funciones con la misma ciudad:

```text
{
  n: 10000,
  ciudad: 'medellín',
  cadena: 493597000,
  unaPasada: 493597000,
  iguales: true
}
```

También las probé con los 12 datos del Día 1 (`"medellín "`), con un solo elemento y con arreglo vacío. En todos los casos devolvieron el mismo valor:

```text
Día 1 ("medellín "): 356000 / 356000
Un elemento:         84000 / 84000
Arreglo vacío:       0 / 0
```

No hubo `NaN`.

### 4. Recorridos y arreglos intermedios

| Versión                 | Qué hace                                                                            | Recorridos completos |                                                       Arreglos nuevos creados | Tiempo Big O  | Espacio extra Big O |
| ------------------------ | ------------------------------------------------------------------------------------ | -------------------: | ----------------------------------------------------------------------------: | ------------- | ------------------- |
| `totalCiudadCadena`    | `map` normaliza, `filter` deja la ciudad, `map` calcula valor, `reduce` suma |                    4 | 3 (el arreglo del primer `map`, el del `filter` y el del segundo `map`) | O(4n) -> O(n) | O(3n) -> O(n)       |
| `totalCiudadUnaPasada` | un `for...of` que revisa y acumula                                                 |                    1 |                                                                             0 | O(n)          | O(1)                |

En la cadena, `reduce` también recorre, pero ya no crea un arreglo nuevo; por eso el conteo queda en 4 recorridos y 3 arreglos intermedios.

### 5. Por qué O(4n) se simplifica a O(n)

Aunque la versión encadenada pasa 4 veces por los datos, cada pasada sigue siendo proporcional a `n`. En Big O no nos importa la constante (el 4), porque lo que queremos describir es cómo crece el trabajo cuando `n` crece mucho.

La regla de simplificación es: se eliminan las constantes multiplicativas. Entonces:

`O(4n) = O(n)`

Eso no significa que las dos versiones tarden exactamente lo mismo en la práctica; significa que las dos crecen de forma lineal. La diferencia importante aquí no está en la categoría de tiempo, sino en la memoria extra.

### 6. Clasificación espacial del motor

Revisé las funciones `static` del motor en `src/analitica.js`. Llamé `n` al tamaño de `ventas`, `k` al tamaño del resultado filtrado, `m` a la cantidad de ciudades distintas, `p` a la cantidad de productos distintos y `r` a la cantidad de clientes recurrentes.

| Función                  | Memoria adicional                                       | Clasificación        | Justificación                                                                                          |
| ------------------------- | ------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------- |
| `valorVenta`            | variables locales                                       | O(1)                  | Solo lee un registro y devuelve un número.                                                             |
| `totalVendido`          | acumulador                                              | O(1)                  | Recorre y suma en una variable.                                                                         |
| `unidadesVendidas`      | acumulador                                              | O(1)                  | Recorre y suma en una variable.                                                                         |
| `ventaMayor`            | referencia al mayor                                     | O(1)                  | Guarda una referencia, no copia el arreglo.                                                             |
| `ticketPromedio`        | acumulador y contador                                   | O(1)                  | Solo números auxiliares.                                                                               |
| `ventasPorCiudad`       | acumulador y ciudad normalizada                         | O(1)                  | No crea arreglos ni objetos proporcionales a `n`.                                                     |
| `totalVendidoM`         | arreglo de `filter`                                   | O(n) peor caso        | `filter` crea un arreglo intermedio antes del `reduce`.                                             |
| `unidadesVendidasM`     | acumulador                                              | O(1)                  | El `reduce` solo lleva un número.                                                                    |
| `ventasPorCiudadM`      | arreglo de `filter`                                   | O(n) peor caso        | `filter` crea un arreglo intermedio antes del `reduce`.                                             |
| `totalPorCiudad`        | objeto diccionario                                      | O(m)                  | Crea un objeto con una llave por ciudad distinta (proporcional a ciudades, no guarda todas las ventas). |
| `unidadesPorProducto`   | objeto diccionario                                      | O(p)                  | Crea un objeto con una llave por producto distinto.                                                     |
| `topProductosPorValor`  | diccionario + `entries` + `map` + copia de `sort` | O(p)                  | Guarda totales por producto y luego crea listas proporcionales a la cantidad de productos.              |
| `ventasDelDia`          | arreglo filtrado                                        | O(k) (O(n) peor caso) | `filter` devuelve un arreglo nuevo con las ventas del día.                                           |
| `primeraVenta`          | ninguna estructura nueva                                | O(1)                  | Solo lee la posición 0.                                                                                |
| `totalVendidoContado`   | acumulador y contador                                   | O(1)                  | Igual que `totalVendido`, con contador.                                                               |
| `ventaMayorContado`     | referencia y contador                                   | O(1)                  | Igual que `ventaMayor`, con contador.                                                                 |
| `totalPorCiudadContado` | objeto diccionario y contador                           | O(m)                  | Igual que `totalPorCiudad`, con contador.                                                             |
| `clientesRecurrentes`   | arreglo `recurrentes`                                 | O(r) (O(n) peor caso) | Guarda clientes repetidos encontrados; en el peor caso crece con los datos.                             |
| `totalCiudadCadena`     | 3 arreglos intermedios                                  | O(n)                  | Cada `map/filter` crea un arreglo nuevo.                                                              |
| `totalCiudadUnaPasada`  | acumulador y ciudad normalizada                         | O(1)                  | No crea arreglos intermedios.                                                                           |

Las que más atención piden son `totalPorCiudad` y `topProductosPorValor`: no guardan copias completas de las ventas, pero sí crean estructuras que crecen según categorías distintas (ciudades o productos). En este dataset son pocas, pero la clasificación correcta es proporcional a esas categorías.

### 7. Decisión final

Dejaría `totalCiudadUnaPasada` como la versión principal en el motor.

La versión encadenada se lee muy bien porque cada paso dice qué hace (`normalizar`, `filtrar`, `calcular`, `sumar`), y por eso la conservo como evidencia de la comparación. Pero crea 3 arreglos intermedios por cada consulta. Con 10.000 ventas no duele mucho; con historiales grandes y un servidor con memoria limitada, eso significa reservar memoria extra varias veces para llegar al mismo número.

La de una pasada da el mismo resultado, también es fácil de leer y usa memoria extra constante O(1). Como el objetivo del motor es calcular indicadores sobre datos que pueden crecer, prefiero la versión que cuida mejor los recursos.

### 8. Problemas, decisiones y experiencias

- **Regla de negocio:** mantuve la misma regla de `ventasPorCiudad` (normalizar ciudad y usar `valorVenta`) para que la comparación fuera justa entre las dos versiones.
- **Conteo de arreglos:** conté solo los arreglos nuevos creados por la cadena (`map`, `filter`, `map`). `reduce` recorre pero no crea otro arreglo.
- **Constantes en Big O:** al principio puede parecer que O(4n) es “peor” que O(n), pero Big O describe el crecimiento; por eso la simplificación elimina la constante.
- **Clasificación espacial:** tuve que separar “constante” de “proporcional”. No todas las proporcionales son O(n): algunas son O(m) o O(p), porque crecen con ciudades/productos distintos, no con cada venta. Aun así son memoria adicional que depende de los datos.
- **Verificación:** confirmé igualdad con 10.000 ventas generadas, probé Día 1/un elemento/vacío, corrí `node --check` en los `.js` y `node src/verificar.js` siguió en OK.

### MINIRETO 8

### 1. Qué pedía el minireto

Preparar un documento técnico de rendimiento para el marketplace: claro, con evidencia y sin opiniones. Debía incluir todas las funciones del motor, sus complejidades de tiempo y espacio, mediciones con 10.000 ventas, una proyección a 1.000.000, riesgos y un plan de optimización.

### 2. Qué hice

Creé `RENDIMIENTO.md` en la raíz del repositorio con:

- tabla completa de las funciones del motor (las del Día 1, las versiones `*M`, las instrumentadas `*Contado` del MR5, `clientesRecurrentes` del MR6 y las dos versiones de `totalCiudad` del MR7);
- justificación de cada complejidad basada en el código (ciclos, acumuladores, arreglos intermedios, objetos/diccionarios);
- mediciones con 10.000 ventas generadas con `src/generador.js` (tiempo) y operaciones del MR5 (contador);
- proyección a 1.000.000 de ventas calculada desde mediciones reales;
- sección de riesgos ordenada por criterio;
- plan de optimización para `clientesRecurrentes` (mayor riesgo) sin implementar.

### 3. Medición usada para la evidencia (n = 10.000)

Medí las funciones con `generarVentas(10000)` en Node.js. Resumen (tiempos puntuales):

```text
valorVenta: 0.0015 ms
totalVendido: 0.4833 ms
unidadesVendidas: 0.3646 ms
ventaMayor: 0.3396 ms
ticketPromedio: 0.8817 ms
ventasPorCiudad: 1.3417 ms
totalVendidoM: 0.7519 ms
unidadesVendidasM: 0.6339 ms
ventasPorCiudadM: 1.7059 ms
totalPorCiudad: 3.9197 ms
unidadesPorProducto: 0.8310 ms
topProductosPorValor: 0.7314 ms
ventasDelDia: 0.2064 ms
primeraVenta: 0.0013 ms / 1 op (MR5)
totalVendidoContado: 0.2709 ms / 20000 ops (MR5)
ventaMayorContado: 0.2551 ms / 30000 ops (MR5)
totalPorCiudadContado: 2.6214 ms / 20000 ops (MR5)
clientesRecurrentes: 482.1304 ms
totalCiudadCadena: 1.3595 ms
totalCiudadUnaPasada: 10.0603 ms (medición puntual variable)
```

Para `clientesRecurrentes` también usé la evidencia de MR6 (16.000 y 100.000 real) porque muestra mejor el crecimiento cuadrático.

### 4. Decisiones y criterio

- **Incluí `*M` y `*Contado`:** están en el motor (`src/analitica.js`) y sirven como evidencia de comparación (métodos vs ciclos) y de conteo de operaciones.
- **Proyección:** usé regla lineal para O(n) (`*100` de 10.000 a 1.000.000) y regla cuadrática para O(n²) (`* (1.000.000/16.000)^2`) tomando la base medida en MR6.
- **Riesgos:** ordené por crecimiento temporal primero, luego memoria extra. Por eso `clientesRecurrentes` quedó de primero.
- **Plan sin implementar:** dejé la idea de guardar clientes vistos en una estructura de consulta rápida (objeto/Set/Map) para pasar de comparar todos contra todos a una sola pasada.

### 5. Revisión con compañero

Hablé con un compañero y revisamos el informe.

- **Observación recibida:** me sugirió que la tabla no solo mostrara el Big O, sino también de dónde salía cada complejidad en el código y la evidencia medida, para que no se viera como una opinión.
- **Respuesta:** agregué la columna de justificación basada en el código (qué recorre, qué crea, qué acumula) y la columna de operaciones/tiempo medido con `n=10.000`. También dejé la proyección con la fórmula y la base usada para que se pueda recalcular.

### 6. Verificación

- Revisé que `RENDIMIENTO.md` incluya todas las funciones `static` del motor y las secciones pedidas (tabla, proyección, riesgos, plan).
- La proyección de `clientesRecurrentes` usa la medición real de MR6 (16.000 y 100.000) y la fórmula cuadrática.
- `clientesRecurrentes` quedó como riesgo #1 y el plan explica el trabajo repetido y qué información guardar.
- No ejecuté commit/push; eso lo haces tú manualmente.

### 7. Problemas y experiencias

- **Tiempos variables:** una medición puntual puede salir rara (por ejemplo `totalCiudadUnaPasada` en esta corrida). Por eso dejé la evidencia estructural y la tendencia de MR5/MR6/MR7, no solo un número suelto.
- **No implementar la mejora:** el plan pedía describir la idea, no codificarla; además convenía dejar `clientesRecurrentes` como evidencia del diagnóstico.

### MINIRETO 9

### 1. Qué pedía el minireto

El marketplace exige que el reporte responda en menos de un segundo con 100.000 ventas. La versión actual de clientes recurrentes tardaba minutos. Tocaba aplicar el método de resolución de retos y optimizar usando una estructura de búsqueda rápida (`Set` y `Map`).

### 2. Método de resolución (las 6 fases)

#### Fase 1: Entender

- **Entrada:** `ventas`, un arreglo de objetos venta (con `cliente`, entre otros campos).
- **Salida:** una lista con los clientes que compraron más de una vez (clientes recurrentes), sin repetirlos.
- **Restricciones:** debe responder en menos de 1 segundo con 100.000 ventas. El servidor tiene memoria limitada (del reto anterior), así que también importa no desperdiciar recursos.
- **Casos borde:** arreglo vacío `[]` -> `[]`; una sola venta -> `[]`; ninguna compra repetida -> `[]`; todos repiten -> devuelve esos clientes una vez.

#### Fase 2: Ejemplos

Con los datos del Día 1 (12 ventas), los clientes que aparecen más de una vez son `C01`, `C02` y `C03`. `C06` aparece una vez (y además con cantidad 0, pero la función mira el cliente, no la cantidad).

Ejemplo borde pequeño:

```js
[
  { cliente: "C01" },
  { cliente: "C02" },
  { cliente: "C01" }
]
// salida esperada: ["C01"]
```

#### Fase 3: Fuerza bruta

La versión original (`clientesRecurrentes`) compara cada venta con todas las siguientes usando dos ciclos anidados y revisa con `includes` si ya estaba guardado:

- comparaciones de pares: `n * (n - 1) / 2` -> **O(n²)** en tiempo.
- `includes` recorre el arreglo `recurrentes` -> costo extra en el peor caso.
- memoria: arreglo `recurrentes` -> **O(r)** (hasta O(n) en peor caso).
- evidencia MR6: 16.000 ventas tardó 1.708 s y 100.000 tardó 68.7 s.

#### Fase 4: Idea de optimización

El trabajo repetido era comparar todos contra todos y volver a buscar en `recurrentes` con `includes`. La idea: guardar los clientes ya vistos en una estructura con búsqueda rápida.

- Con `Set`: recuerdo qué clientes ya vi. Si lo vuelvo a ver, va al `Set` de recurrentes. No comparo pares.
- Con `Map`: cuento cuántas compras tiene cada cliente en una pasada y luego saco los que tienen más de 1.

#### Fase 5: Implementar

Agregué en `src/analitica.js`:

```js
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
```

`clientesRecurrentesSet` usa `Set` con `add`, `has` y `size`. `comprasPorCliente` usa `Map` con `set`, `get` y `has`. `clientesRecurrentesMap` obtiene los recurrentes a partir de ese `Map`.

#### Fase 6: Probar

Verifiqué que las tres versiones devuelven los mismos clientes (comparando resultados ordenados, porque el orden puede cambiar):

- **Día 1 (12 ventas):** original, Set y Map -> `["C01", "C02", "C03"]` (iguales).
- **5.000 ventas generadas:** las tres devolvieron la misma lista ordenada (1322 clientes recurrentes en esa corrida).
- **Vacío y 1 elemento:** `[]` en las versiones nuevas, igual que la original.

### 3. Medición comparativa

Medí con `src/medir-recurrentes-opt.js` (`console.time`/`console.timeEnd`, `generarVentas(n)`). La original no se ejecutó en 100.000 porque ya medía 68.7 s en MR6 (no razonable para esta prueba).

| n | Original (anidada + includes) | Set (vistos + recurrentes) | Map (conteo por cliente) |
| -: | ----------------------------: | -------------------------: | -----------------------: |
| 1.000 | 7.531 ms | 0.402 ms | 0.895 ms |
| 10.000 | 529.873 ms | 2.552 ms | 2.606 ms |
| 100.000 | 68.675 s (MR6, omitida aquí) | 33.679 ms | 14.230 ms |

### 4. Qué muestra la tabla

- La original crece de forma cuadrática: al pasar de 1.000 a 10.000 (x10 en datos) pasó de 7.5 ms a 529.9 ms (x70 aprox. en esa corrida), y a 100.000 ya se va a decenas de segundos/minuto. La tendencia real confirmada en MR6 es O(n²).
- Las versiones con `Set` y `Map` crecen de forma lineal: al pasar de 10.000 a 100.000 (x10) pasaron de ~2.5 ms a ~14-34 ms. Siguen muy por debajo de 1 segundo.
- Con 100.000 ventas, `Set` y `Map` cumplen la exigencia del marketplace (< 1 segundo).

### 5. Intercambio entre tiempo y memoria

La optimización cambia tiempo por memoria:

- **Antes (original):** tiempo O(n²) porque compara pares y busca con `includes`; memoria extra O(r) para la lista de recurrentes.
- **Ahora (Set/Map):** tiempo O(n) porque hace una sola pasada; memoria extra O(u), donde `u` es la cantidad de clientes únicos (el `Set` de vistos y/o el `Map` de conteo guardan clientes).

Es un intercambio conveniente: se usa un poco más de memoria para guardar quién ya apareció, pero se elimina el trabajo repetido. En un servidor con memoria limitada sigue siendo razonable porque la memoria crece proporcional a clientes únicos, no al cuadrado de las ventas; y el tiempo baja de minutos a milisegundos.

### 6. Problemas, decisiones y experiencias

- **Orden del resultado:** `Set` y `Map` pueden devolver clientes en orden diferente al de la original. Por eso en las pruebas comparé los arreglos ordenados.
- **100.000 en la original:** no la ejecuté en esta medición porque MR6 ya mostró que tarda ~68.7 s; dejé ese dato en la tabla.
- **`comprasPorCliente`:** lo dejé como método aparte porque el enunciado lo pedía y además deja útil el conteo por cliente para otros reportes.
- **Uso de `size`:** en la versión con `Set` usé `recurrentes.size` para cumplir el requisito y dejar claro el caso vacío.
- **Verificación:** `node --check` en `src/analitica.js` y `src/medir-recurrentes-opt.js`, pruebas con Día 1/5.000/[]/1 elemento y medición comparativa ejecutada.

### MINIRETO 10

### 1. Qué pedía el minireto

Para la campaña de fin de año pidieron dos cosas: sugerir dos productos distintos cuyo precio sume exactamente el valor de una tarjeta regalo, y también identificar el producto estrella de cada ciudad y el primer cliente de la temporada que compró una sola vez. La idea era resolverlo con estructuras clave-valor (`Map`) en tiempo lineal.

### 2. Catálogo

Creé `src/catalogo.js` con el catálogo como arreglo de objetos (`producto`, `precio`) con los 8 productos del enunciado.

### 3. Combo regalo: fuerza bruta

Primero hice `comboRegaloFuerzaBruta(catalogo, valor)`. Prueba todos los pares posibles con dos ciclos anidados:

```js
function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }

  return null;
}
```

Complejidad: compara pares `i, j` -> tiempo **O(n²)**. Solo usa variables de índice -> espacio extra **O(1)**.

### 4. Combo regalo: versión optimizada con Map

Luego hice `comboRegalo(catalogo, valor)` con un `Map` de precios ya vistos. Para cada producto calculo el complemento (`valor - precio`) y pregunto si ya apareció:

```js
function comboRegalo(catalogo, valor) {
  const vistos = new Map();

  for (const item of catalogo) {
    const complemento = valor - item.precio;

    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item];
    }

    vistos.set(item.precio, item);
  }

  return null;
}
```

Complejidad: recorre el catálogo una sola vez -> tiempo **O(n)**. El `Map` puede guardar hasta `n` productos -> espacio **O(n)**.

### 5. Pruebas de comboRegalo

```text
comboRegalo(catalogo, 87000) -> ["Origen Huila 500 g|42000", "Origen Sierra 500 g|45000"]
comboRegalo(catalogo, 61000) -> ["Origen Nariño 250 g|26000", "Taza de cerámica|35000"]
comboRegalo(catalogo, 10000) -> null
comboRegalo([], 87000)       -> null
fuerza bruta 87000           -> ["Origen Huila 500 g", "Origen Sierra 500 g"]
```

Para 87.000 encontró la combinación válida (Origen Huila 500 g y Origen Sierra 500 g). Para 61.000 también encontró combinación. Para un valor sin combinación devolvió `null`.

### 6. Traza de la versión optimizada (valor 87.000)

| Paso | Producto actual | Precio | Complemento (87000-precio) | ¿Estaba el complemento en el Map? | Acción | Map (precios guardados) |
| ---: | --------------- | -----: | -------------------------: | --------------------------------- | ------ | ----------------------- |
| 1 | Origen Nariño 250 g | 26000 | 61000 | no | guardar 26000 | {26000} |
| 2 | Origen Huila 500 g | 42000 | 45000 | no | guardar 42000 | {26000, 42000} |
| 3 | Origen Sierra 500 g | 45000 | 42000 | sí | devolver [Huila 500 g, Sierra 500 g] | {26000, 42000} |

Solo recorrió 3 productos (una sola pasada) y paró apenas encontró el complemento.

### 7. Producto estrella por ciudad

Implementé `productoEstrellaPorCiudad(ventas)` en `Analitica`. Uso un `Map` por ciudad para contar apariciones de cada producto (frecuencia por registro de venta). Luego elijo el más frecuente de cada ciudad.

```js
static productoEstrellaPorCiudad(ventas) {
  const nombresCiudad = { "medellín": "Medellín", "bogotá": "Bogotá", "cali": "Cali", "pereira": "Pereira" };
  const conteosPorCiudad = new Map();

  for (const venta of ventas) {
    if (!venta || typeof venta.ciudad !== "string" || typeof venta.producto !== "string") {
      continue;
    }
    const claveCiudad = venta.ciudad.trim().toLowerCase();
    const ciudad = nombresCiudad[claveCiudad] || venta.ciudad.trim();
    const producto = venta.producto.trim();
    if (!conteosPorCiudad.has(ciudad)) {
      conteosPorCiudad.set(ciudad, new Map());
    }
    const conteoProductos = conteosPorCiudad.get(ciudad);
    conteoProductos.set(producto, (conteoProductos.get(producto) || 0) + 1);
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
```

Resultado con datos del Día 1:

```text
{
  'Medellín': 'Origen Huila 500 g',
  'Bogotá': 'Origen Nariño 250 g',
  Cali: 'Prensa francesa',
  Pereira: 'Origen Huila 500 g'
}
```

**Regla de desempate:** si dos productos tienen la misma cantidad de apariciones, se deja el primero que alcanzó ese máximo recorriendo las ventas en orden. Ejemplo: en Cali los tres productos aparecen 1 vez; queda "Prensa francesa" porque fue la primera aparición en esa ciudad.

Con arreglo vacío devuelve `{}`.

### 8. Primer cliente único

Implementé `primerClienteUnico(ventas)` con dos recorridos y un `Map`:

```js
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
```

- Primer recorrido: cuenta cuántas veces aparece cada cliente.
- Segundo recorrido: vuelve a recorrer las ventas en orden original y devuelve el primer cliente cuyo conteo sea 1.

Con los datos del Día 1 devuelve `C04` (aparece una sola vez, en la venta 5). Con arreglo vacío devuelve `null`.

### 9. Clasificación de complejidad (las tres funciones)

| Función | Tiempo | Espacio | Justificación |
| ------- | ------ | ------- | ------------- |
| `comboRegalo` (optimizada) | O(n) | O(n) | Recorre el catálogo una sola vez. En cada paso hace `has/get/set` en `Map` (búsqueda por clave rápida) y guarda productos vistos en el `Map`. |
| `productoEstrellaPorCiudad` | O(n) | O(n) | Primer recorrido O(n) para contar apariciones por ciudad/producto en Maps. El segundo recorre las ciudades y sus productos (a lo sumo el total de ventas/categorías vistas), también proporcional a los datos. |
| `primerClienteUnico` | O(n) | O(u) | Dos recorridos sobre `ventas` (2n -> O(n)). El `Map` guarda un conteo por cliente único (`u`). |

Las tres son lineales en tiempo porque no usan ciclos anidados que comparen todos contra todos; usan `Map` para consultar por clave sin recorrer otra lista.

### 10. Problemas, decisiones y experiencias

- **Nombres:** dejé `comboRegalo` como la versión optimizada (la que pide el enunciado) y `comboRegaloFuerzaBruta` como evidencia de la primera solución.
- **Catálogo:** lo puse en `src/catalogo.js` como arreglo de objetos, separado de `datos.js` porque es otro dataset.
- **Empate en Cali:** había empate de 1 aparición entre tres productos; documenté que gana el primero que aparece en el orden de las ventas.
- **`primerClienteUnico`:** el primer recorrido cuenta y el segundo respeta el orden original de las ventas; por eso devuelve el primer cliente único según aparezca en el historial.
- **Verificación:** `node --check` en `src/catalogo.js` y `src/analitica.js`, pruebas de combo (87000/61000/null/vacío), estrella por ciudad y primer cliente único (C04) con Día 1, y `src/verificar.js` en OK.

### MINIRETO 11

### 1. Qué pedía el minireto

La gerente quería saber cuál fue la mejor semana de ventas del último mes (7 días consecutivos con mayor total) y además el equipo comercial pidió una función para encontrar dos productos que sumen como máximo un presupuesto, pero lo más cerca posible. Había que resolverlo con ventana deslizante y con dos punteros.

### 2. Datos de septiembre

Agregué `ventasDiariasSeptiembre` en `src/datos.js` (30 días, valores en miles de pesos), tal como venía en el enunciado.

### 3. Mejor semana: fuerza bruta

Implementé `mejorSemanaBruta(dias, k)` en `src/analitica.js`. Para cada inicio posible suma el bloque completo de `k` días desde cero.

```js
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
```

Complejidad: por cada inicio recorre `k` días -> tiempo **O(n*k)**. Espacio extra **O(1)**.

### 4. Mejor semana: ventana deslizante

Implementé `mejorSemana(dias, k)` con ventana fija. Calcula la primera ventana y luego, en vez de volver a sumar todo, suma el día que entra y resta el que sale.

```js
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
```

Complejidad: recorre los datos una vez -> tiempo **O(n)**. Solo guarda suma, mejor total e inicio -> espacio extra **O(1)**.

### 5. Traza de las tres primeras ventanas (septiembre, k=7)

Datos: `[320, 410, 280, 390, 510, 620, 700, 300, 290, ...]`

| Ventana | Inicio día (1-based) | Índices | Día que sale | Día que entra | Cálculo | Total |
| ------: | -------------------: | ------- | -----------: | ------------: | ------- | ----: |
| 1 | 1 | 0-6 | - | 320,410,280,390,510,620,700 | 320+410+280+390+510+620+700 | 3230 |
| 2 | 2 | 1-7 | 320 | 300 | 3230 - 320 + 300 | 3210 |
| 3 | 3 | 2-8 | 410 | 290 | 3210 - 410 + 290 | 3090 |

La ventana no vuelve a sumar los 7 días: solo ajusta por el que sale y el que entra.

### 6. Prueba con septiembre y 100.000 días

Con los datos de septiembre (`k=7`):

```text
mejorSemanaBruta(ventasDiariasSeptiembre, 7) -> { inicioDia: 24, total: 3670 }
mejorSemana(ventasDiariasSeptiembre, 7)      -> { inicioDia: 24, total: 3670 }
iguales: true
```

La mejor semana de septiembre inicia en el **día 24** y suma **3670** (miles de pesos).

Con 100.000 días aleatorios (`k=7`, script `src/medir-ventana.js`):

```text
mejorSemanaBruta n=100000 k=7: 2.562ms
mejorSemana n=100000 k=7: 0.77ms
bruta:   { inicioDia: 15219, total: 6275 }
ventana: { inicioDia: 15219, total: 6275 }
iguales: true
```

Ambas dieron el mismo resultado. La ventana fue más rápida porque no repite sumas.

### 7. parMasCercano (dos punteros)

Implementé `parMasCercano(precios, presupuesto)` en `src/catalogo.js`. Primero ordena una copia por precio y luego usa dos punteros (izquierda y derecha).

```js
function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorPar = null;
  let mejorSuma = -1;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

    if (suma > presupuesto) {
      derecha -= 1;
    } else {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda += 1;
    }
  }

  return mejorPar;
}
```

Lógica:
- si la suma se pasa del presupuesto, bajo el puntero derecho para probar un precio menor;
- si la suma cabe, la comparo con la mejor y subo el puntero izquierdo para intentar acercarme más al presupuesto.

### 8. Pruebas de parMasCercano

```text
presupuesto 100000 -> Filtros de papel x100 + Origen Huila 1 kg (suma 97000)
presupuesto 140000 -> Origen Sierra 500 g + Prensa francesa (suma 140000)
presupuesto 40000  -> null
```

Nunca supera el presupuesto. Con 40.000 no hay solución porque los dos más baratos suman 44.000.

### 9. Traza de punteros (presupuesto 100.000)

Catálogo ordenado por precio:
`Filtros(18000) | Nariño 250g(26000) | Taza(35000) | Huila 500g(42000) | Sierra 500g(45000) | Huila 1kg(79000) | Prensa(95000) | Molino(120000)`

| i | j | Izquierda | Derecha | Suma | Decisión |
| -: | -: | --------- | ------- | ---: | -------- |
| 0 | 7 | Filtros (18000) | Molino (120000) | 138000 | > 100000: se pasa, mover derecha (j--) para bajar suma |
| 0 | 6 | Filtros (18000) | Prensa (95000) | 113000 | > 100000: se pasa, mover derecha (j--) |
| 0 | 5 | Filtros (18000) | Huila 1kg (79000) | 97000 | <= 100000 y mejora: guardar y mover izquierda (i++) para buscar algo más cerca |
| 1 | 5 | Nariño (26000) | Huila 1kg (79000) | 105000 | > 100000: se pasa, mover derecha (j--) |
| 1 | 4 | Nariño (26000) | Sierra (45000) | 71000 | <= 100000 pero no mejora (71000 < 97000): mover izquierda (i++) |
| 2 | 4 | Taza (35000) | Sierra (45000) | 80000 | <= 100000 pero no mejora: mover izquierda (i++) |
| 3 | 4 | Huila 500g (42000) | Sierra (45000) | 87000 | <= 100000 pero no mejora: mover izquierda (i++) |

Resultado: `Filtros de papel x100 + Origen Huila 1 kg`, suma `97000`.

### 10. Complejidad

| Función | Tiempo | Espacio | Justificación |
| ------- | ------ | ------- | ------------- |
| `mejorSemanaBruta` | O(n*k) | O(1) | Para cada inicio vuelve a sumar `k` días. |
| `mejorSemana` | O(n) | O(1) | Suma la primera ventana y después solo ajusta sumando el que entra y restando el que sale (una pasada). |
| `parMasCercano` | O(n log n) | O(n) | `sort` ordena la copia (`O(n log n)`); el recorrido con dos punteros es `O(n)`. Predomina el ordenamiento, por eso queda O(n log n). La copia ordenada usa O(n). |

### 11. Problemas, decisiones y experiencias

- **Inicio de día 1-based:** lo dejé así para que se lea como negocio (“día 24”), no como índice de arreglo.
- **Bordes:** si `k <= 0` o `k > dias.length` devuelvo `null`; si no hay par dentro del presupuesto también `null`.
- **Copia antes de ordenar:** usé `[...precios].sort(...)` para no modificar el catálogo original.
- **Por qué se mueven los punteros:** derecha baja cuando la suma se pasa; izquierda sube cuando la suma cabe, buscando acercarse más al presupuesto sin pasarse.
- **Verificación:** `node --check` en archivos tocados, pruebas de septiembre y 100.000 días (iguales), pruebas de presupuestos 100000/140000/40000 y `src/verificar.js` OK.

### MINIRETO 12

### 1. Qué pedía el minireto

Cerrar la semana con la versión v1.0: un solo comando que muestre todo el análisis, con datos reales o con `n` ventas generadas, en pocos segundos. También había que comparar v0.1 vs v1.0, actualizar `RENDIMIENTO.md`, convertir `README.md` en documentación de producto y dejar la bitácora con el resumen de los 12 miniretos.

### 2. Integración en el reporte final

Actualicé `src/reporte.js` para que:

- lea `process.argv[2]`: sin argumento usa datos reales del Día 1; con número usa `generarVentas(n)`;
- muestre las secciones del reporte base (resumen, ciudad, unidades por producto, top 3, resumen por día);
- agregue las secciones nuevas: clientes recurrentes, producto estrella por ciudad, combo de regalo sugerido, par más cercano al presupuesto, cliente para cupón y mejor semana;
- mida el tiempo total con `console.time` / `console.timeEnd`.

En el flujo del reporte usé versiones optimizadas: `clientesRecurrentesSet` (no la original O(n²)), `productoEstrellaPorCiudad`, `comboRegalo`, `parMasCercano`, `primerClienteUnico` y `mejorSemana`.

### 3. Pruebas del comando

```text
node src/reporte.js          -> muestra todas las secciones con datos reales (Día 1)
node src/reporte.js 100000   -> muestra todas las secciones con 100.000 ventas generadas
Tiempo total reporte v1.0 (100000): ~160 ms
```

El reporte con 100.000 ventas quedó muy por debajo de 5 segundos.

### 4. Comparación v0.1 vs v1.0

Medí la base funcional v0.1 (resumen/ciudad/producto/top/día) contra v1.0 (todo lo anterior + análisis nuevos optimizados), con el mismo generador:

| Versión | 10.000 ventas | 100.000 ventas |
| --- | ---: | ---: |
| v0.1 (base) | 8.897 ms | 60.759 ms |
| v1.0 (integrada, optimizada) | 12.800 ms | 105.437 ms |
| v1.0 hipotética con recurrentes O(n²) | inviable por crecimiento cuadrático | ~68.7 s solo en recurrentes (MR6) |

La v1.0 hace más trabajo, pero sigue siendo lineal y rápida porque no usa la función cuadrática en el reporte.

### 5. Documentación y rendimiento

- Actualicé `RENDIMIENTO.md`: agregué funciones nuevas a la tabla (Set/Map, combo, frecuencias, ventana, dos punteros) y la sección de comparación v0.1 vs v1.0 con mediciones reales.
- Reescribí `README.md` como documentación de producto: descripción, cómo ejecutar, preguntas que responde y estructura del proyecto.

### 6. Decisiones

- **Modo real vs generado:** `node src/reporte.js` usa `datos.js`; `node src/reporte.js 100000` usa `generador.js`.
- **Mejor semana en generado:** como el generador usa 6 fechas, el reporte calcula la mejor ventana disponible sobre esas fechas y lo deja claro en la salida.
- **Sin O(n²) en reporte final:** no se llama `clientesRecurrentes` original; se usa `clientesRecurrentesSet`.
- **No commit/push:** dejo cambios listos y el mensaje sugerido; el commit/push lo haces tú.

### 7. Resumen de los 12 MiniRetos

| MiniReto | Qué construí | Qué aportó al producto |
| --- | --- | --- |
| 1 | Repositorio, `datos.js` y exploración | Base de datos crudos y casos borde detectados. |
| 2 | Indicadores con ciclos (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`) | Primeras métricas del negocio. |
| 3 | Versiones con métodos, agrupaciones y ranking | Comparación ciclos vs métodos y reportes por categoría. |
| 4 | `reporte.js` v0.1 y depuración | Primera versión ejecutable por consola. |
| 5 | `generador.js`, contador de operaciones y medición | Herramientas para medir crecimiento. |
| 6 | `clientesRecurrentes` y diagnóstico O(n²) | Evidencia del cuello de botella. |
| 7 | `totalCiudadCadena` vs `totalCiudadUnaPasada` | Comparación tiempo/memoria y decisión de diseño. |
| 8 | `RENDIMIENTO.md` v0.2 | Documento técnico con evidencia y plan. |
| 9 | `clientesRecurrentesSet/Map` y `comprasPorCliente` | Optimización lineal para recurrentes. |
| 10 | `catalogo.js`, `comboRegalo`, `productoEstrellaPorCiudad`, `primerClienteUnico` | Nuevos análisis comerciales con Map. |
| 11 | `mejorSemana` y `parMasCercano` | Ventana deslizante y dos punteros. |
| 12 | Reporte v1.0, README, comparación final | Integración y entrega del producto. |

### 8. Estrategia aplicada en cada optimización

- **MR6 (diagnóstico):** identificar trabajo repetido y medir crecimiento cuadrático antes de optimizar.
- **MR7 (memoria):** comparar misma salida con distinta huella de memoria (cadena O(n) extra vs una pasada O(1)).
- **MR9 (clientes recurrentes):** reemplazar comparaciones todos-contra-todos por estructuras de búsqueda rápida (`Set`/`Map`) para pasar de O(n²) a O(n) a cambio de memoria O(u).
- **MR10 (combos/frecuencias):** usar `Map` para complemento (buscar `valor-precio`) y para conteo de frecuencias en una pasada.
- **MR11 (tiempo/presupuesto):** usar ventana deslizante para no recalcular sumas (O(n*k) -> O(n)) y dos punteros sobre datos ordenados para acercarse al presupuesto sin probar todos los pares.

### 9. Verificación final

- `node --check` en los `.js` del proyecto: OK.
- `node src/reporte.js`: OK, muestra todas las secciones.
- `node src/reporte.js 100000`: OK, muestra todas las secciones y termina en ~160 ms.
- `node src/verificar.js`: OK.
- Ninguna función usada por el reporte final es O(n²).
