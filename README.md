# Cafe Origen Analítica

Mini-reto 1 de Algoritmos 2. Aquí guardo las 12 ventas de Cafe Origen y las decisiones que voy tomando al explorarlas y limpiarlas. Este proyecto se maneja en su propio repositorio, separado del repositorio conjunto en el que se trabajó al inicio.

## Estructura

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js      # las 12 ventas crudas, con sus errores
│   ├── analitica.js  # espacio para el análisis (aún vacío)
│   └── explorar.js   # muestra los datos en consola
├── bitacora.md       # diccionario de datos y casos borde
└── README.md
```

## Cómo ejecutarlo

```bash
node src/explorar.js
```

Eso muestra la cantidad de registros, el primero, el último, el `producto` del índice 4 y la tabla completa con `console.table`.

## Sobre los datos

`src/datos.js` conserva los datos tal como vinieron, incluidos sus errores. La limpieza no se hace ahí: las decisiones están explicadas en `bitacora.md` y se aplicarán sobre una copia en el análisis.
