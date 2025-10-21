// num-helper — Mini librería con funciones útiles para cálculos matemáticos
// Autor: Antonio Castor
// Licencia: MIT

export function sum(arr) {
  if (!Array.isArray(arr)) throw new Error("El parámetro debe ser un arreglo");
  return arr.reduce((a, b) => a + b, 0);
}

export function average(arr) {
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("Debe proporcionar un arreglo con valores");
  return sum(arr) / arr.length;
}

export function max(arr) {
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("Debe proporcionar un arreglo con valores");
  return Math.max(...arr);
}

export function min(arr) {
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("Debe proporcionar un arreglo con valores");
  return Math.min(...arr);
}

export function percentage(part, total) {
  if (total === 0) throw new Error("El total no puede ser 0");
  return (part / total) * 100;
}

export function round(num, decimals = 2) {
  if (typeof num !== "number" || typeof decimals !== "number") throw new Error("Debe ingresar números válidos");
  return Number(num.toFixed(decimals));
}
