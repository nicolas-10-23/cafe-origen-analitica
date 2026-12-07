# Cafe Origen Analítica

Motor de analítica en JavaScript (Node.js) para las 12 ventas de Cafe Origen. El proyecto conserva los datos crudos, calcula indicadores de negocio y genera un reporte por consola. Se maneja en su propio repositorio, separado de otros trabajos del módulo.

## Qué es

Una pequeña capa de analítica que lee `src/datos.js` (datos tal cual vinieron) y responde preguntas de negocio con funciones puras en `src/analitica.js`. La lógica no modifica los datos originales.

## Estructura

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js      # 12 ventas crudas, con sus errores
│   ├── analitica.js  # funciones/indicadores (clase Analitica)
│   ├── explorar.js   # exploración inicial de los datos
│   ├── verificar.js  # compara indicadores ciclo vs métodos
│   └── reporte.js    # reporte de negocio por consola (v0.1)
├── bitacora.md       # diccionario, casos borde, trazas y depuración
└── README.md
```

## Cómo ejecutarlo

Requiere Node.js instalado.

```bash
node src/explorar.js   # explora los datos crudos
node src/verificar.js  # verifica ciclo vs método (OK/DIFERENTE)
node src/reporte.js    # muestra el reporte de negocio v0.1
```

## Qué preguntas responde

- ¿Cuál fue el total vendido y cuántas unidades se vendieron?
- ¿Cuál fue la venta de mayor valor y el ticket promedio?
- ¿Cuánto se vendió por ciudad? (sin duplicar ciudades por espacios/mayúsculas)
- ¿Cuántas unidades se vendieron por producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo se ve el resumen de un día con ventas y de un día sin ventas?

## Sobre los datos

`src/datos.js` conserva los datos tal como vinieron, incluidos sus errores. La normalización y las decisiones se explican en `bitacora.md` y se aplican en las funciones, no sobre el archivo de datos.
