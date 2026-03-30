import { Usuario, UsuarioVIP } from "./usuario.js";
import { Producto, ProductoDigital } from "./producto.js";
import { calcularTotalCarrito } from "./utilidades.js";

let Usuario1 = new Usuario("Sara", "sara13@gmail.com", "cliente")
Usuario1.desactivar();

let Usuarioadmin = new Usuario("Gustavo", "tavo@gmail.com", "administrador")
let UsuarioVIP1 = new UsuarioVIP("Joan", "joan7@gmail.com", "Gold")

console.log(Usuario1.resumen());
console.log(UsuarioVIP1.resumen())
console.log(Usuarioadmin.resumen())


let Producto1 = new Producto("Monitor gamer", 500000, "Electronica")
let Producto2 = new Producto("Teclado gamer", 250000, "Electronica")
let ProductoDigital1 = new ProductoDigital("Spotify", 19000, "mensual")
let ProductoDigital2 = new ProductoDigital("Neflix", 29000, "mensual")
let carrito = [Producto1, Producto2, ProductoDigital1];
let total = calcularTotalCarrito(carrito);

console.log(Producto1.tarjeta());
console.log(Producto2.tarjeta());
console.log(Producto2.aplicarDescuento(20));
console.log(ProductoDigital1.tarjeta());
console.log(ProductoDigital2.tarjeta());

console.log("----------------------------");
console.log("TOTAL DE LA COMPRA: $" + total);
console.log("----------------------------");

