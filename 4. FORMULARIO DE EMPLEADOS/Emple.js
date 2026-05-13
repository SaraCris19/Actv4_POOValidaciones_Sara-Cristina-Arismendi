class SalarioEmpleado{
    constructor(nombre, cargo, salario, HorasExtras){
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.HorasExtras = HorasExtras;
    }   

    validarNombre() {
        if (this.nombre.trim() === "") {
            return "El nombre es obligatorio";
        }
        return "";
    }

    validarCargo() {
        if (this.cargo.trim() === "") {
            return "El cargo es obligatorio";
        }
        return "";
    }
    
    validarSalario() {
        if (this.salario === "") {
            return "El salario es obligatorio";
        }
        return "";
    }

    validarHorasExtras(){
        if (this.HorasExtras === "") {
            return "Las horas extras son obligatorias";
        }
        return "";  
    }

    calcularSalarioTotal() {
        let salarioBase = parseFloat(this.salario);
        let horasExtras = parseFloat(this.HorasExtras);
        let salarioTotal = salarioBase + (horasExtras * 20);
        return salarioTotal;
        }
    }

document.getElementById("registroformulario4").addEventListener("submit", function(event) {

    event.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let cargo = document.getElementById("cargo").value;
    let salario = document.getElementById("salario").value;
    let horasExtras = document.getElementById("horasExtras").value;

    let empleado = new SalarioEmpleado(nombre, cargo, salario, horasExtras);

    let nameError = empleado.validarNombre();
    let cargoError = empleado.validarCargo();
    let salarioError = empleado.validarSalario();
    let horasExtrasError = empleado.validarHorasExtras();
    let salarioTotal = empleado.calcularSalarioTotal();

    document.getElementById("nameError").textContent = nameError;
    document.getElementById("cargoError").textContent = cargoError;
    document.getElementById("salarioError").textContent = salarioError;
    document.getElementById("horasExtrasError").textContent = horasExtrasError;
    document.getElementById("salarioTotal").textContent = "Salario Total: $" + salarioTotal.toFixed(2);

    if (nameError === "" && cargoError === "" && salarioError === "" && horasExtrasError === "") {
        alert("Empleado registrado exitosamente. Salario Total: $" + salarioTotal.toFixed(2));
    }else {
        document.getElementById("Mensaje").textContent = "";
    }

}
    
    
    

    
    
    
    

    
    

