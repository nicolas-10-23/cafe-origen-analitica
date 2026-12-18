const Analitica = require("./analitica.js");

function generarDias(n) {
  const dias = [];
  for (let i = 0; i < n; i++) {
    dias.push(Math.floor(Math.random() * 1000));
  }
  return dias;
}

const dias = generarDias(100000);
const k = 7;

console.time("mejorSemanaBruta n=100000 k=7");
const bruta = Analitica.mejorSemanaBruta(dias, k);
console.timeEnd("mejorSemanaBruta n=100000 k=7");

console.time("mejorSemana n=100000 k=7");
const ventana = Analitica.mejorSemana(dias, k);
console.timeEnd("mejorSemana n=100000 k=7");

console.log("bruta:", bruta);
console.log("ventana:", ventana);
console.log("iguales:", JSON.stringify(bruta) === JSON.stringify(ventana));
