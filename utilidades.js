function calcularTotalCarrito(productos) {
    let total = 0;
    
    for (let p of productos) {
        total += p.calcularTotal(); 
    }
    
    return total;
}

export { calcularTotalCarrito };