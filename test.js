// test.js — Pruebas locales para num-helper
import { sum, average, max, min, percentage, round } from './src/index.js';

console.log("🔢 Pruebas de num-helper\n");

const data = [10, 20, 30, 40, 50];

console.log("Suma:", sum(data)); // 150
console.log("Promedio:", average(data)); // 30
console.log("Máximo:", max(data)); // 50
console.log("Mínimo:", min(data)); // 10
console.log("Porcentaje (25 de 200):", percentage(25, 200)); // 12.5
console.log("Redondear 3.141592 a 3 decimales:", round(3.141592, 3)); // 3.142
