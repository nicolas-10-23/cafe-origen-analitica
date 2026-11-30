# Bitácora: Cafe Origen Analítica

## MINIRETO 1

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

## MINIRETO 2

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
