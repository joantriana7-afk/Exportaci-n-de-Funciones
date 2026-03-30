class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio * 1.19;
    }

    aplicarDescuento(porcentaje) {
        const precioConDescuento = this.precio - (this.precio * (porcentaje / 100));
        return `Se aplicó un descuento del ${porcentaje}%. Nuevo precio: ${precioConDescuento}`;
    }    

    resumen() {
        return `nombre: ${this.nombre}, categoria: ${this.categoria}, precio base: ${this.precio}`

    }

    tarjeta() {
        return `Nombre: ${this.nombre}, categoria: ${this.categoria}, precio con iva: ${this.calcularTotal()}`

    }
}

/*/let Producto1 = new Producto("Monitor gamer", 500000, "Electronica") 
let Producto2 = new Producto("Silla gamer", 450000, "Muebles")

console.log(Producto1.tarjeta());
console.log(Producto2.tarjeta());
console.log(Producto1.aplicarDescuento(40));/*/

class ProductoDigital extends Producto{
    constructor(nombre, precio, licencia){
        super(nombre, precio, "Digital")
        this.licencia = licencia
    }

    calcularTotal(){
        return this.precio
    }

    tarjeta(){
        return `Nombre: ${this.nombre}, Categoria: ${this.categoria}, Precio: ${this.calcularTotal()}, Licencia: ${this.licencia}`;
    }

}

/*/let ProductoDigital1 = new ProductoDigital("Spotify", 19000, "mensual")

console.log(ProductoDigital1.tarjeta());
console.log(Producto1.tarjeta());/*/


export { Producto, ProductoDigital };

