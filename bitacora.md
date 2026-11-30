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
