import { hashPassword } from './app/utils/password.js';

const nuevaContrasena = 'admin123'; // Cambia esto a lo que quieras
const hash = hashPassword(nuevaContrasena);

console.log('='.repeat(60));
console.log('Contraseña:', nuevaContrasena);
console.log('='.repeat(60));
console.log('Hash para la BD:');
console.log(hash);
console.log('='.repeat(60));