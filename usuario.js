class Usuario{
    constructor(nombre, email, rol = "cliente"){
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;

    }

    saludo(){
        return "Hola, soy " + this.nombre + ", rol: " + this.rol
    }

    desactivar(){
        this.activo = false;
        return "Su estado es desactivado"
    }

    resumen(){
        return `Nombre: ${this.nombre}, email: ${this.email}, rol: ${this.rol}, cuenta activa: ${this.activo}`
    }


}

/*/
let Usuario1 = new Usuario("Sara", "sara13@gmail.com", "cliente")
let Usuario2 = new Usuario("Gustavo", "tavo10@gmail.com", "empleado")


console.log(Usuario1.saludo());
console.log(Usuario1.resumen());
console.log(Usuario2.saludo());
console.log(Usuario2.resumen());/*/



class UsuarioVIP extends Usuario{
    constructor(nombre, email, membresía){
        super(nombre, email);
        this.membresía = membresía
        this.rol = "clienteVip"
    }

    saludo(){
        return `${super.saludo()} La membresía es: ${this.membresía}`; mem
    }

    beneficios(){
        return "Tienes acceso a descuentos exclusivos"
    }


}

/*/
let UsuarioVIP1 = new UsuarioVIP("Joan", "joan7@gmail.com", "Gold")

console.log(UsuarioVIP1.resumen())
console.log(UsuarioVIP1.saludo())
console.log(UsuarioVIP1.desactivar())/*/


export{ Usuario, UsuarioVIP };


