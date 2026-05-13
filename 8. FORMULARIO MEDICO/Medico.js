class FormularioMedico {
    constructor(nombre, edad, peso, estatura) {
        this.nombre = nombre;
        this.edad = edad;
        this.peso = peso;
        this.estatura = estatura;
    }

    validarNombre() {
        if (this.nombre.trim() === "") {
            return "El nombre es obligatorio";
        }
        return "";
    }

    validarEdad() {
        if (this.edad === "") {
            return "La edad es obligatoria";
        }
        if (parseInt(this.edad) <= 0) {
            return "La edad debe ser mayor a 0";
        }
        return "";
    }

    validarPeso() {
        if (this.peso === "") {
            return "El peso es obligatorio";
        }
        if (parseFloat(this.peso) <= 0) {
            return "El peso debe ser mayor a 0";
        }
        return "";
    }

    validarEstatura() {
        if (this.estatura === "") {
            return "La estatura es obligatoria";
        }
        if (parseFloat(this.estatura) <= 0 || parseFloat(this.estatura) > 3) {
            return "Ingrese una estatura válida en metros (ej. 1.70)";
        }
        return "";
    }

    calcularIMC() {
        let p = parseFloat(this.peso);
        let e = parseFloat(this.estatura);
        return p / (e * e);
    }

    clasificarIMC(imc) {
        if (imc < 18.5) {
            return "Bajo peso";
        } else if (imc >= 18.5 && imc < 25) {
            return "Normal";
        } else {
            return "Sobrepeso";
        }
    }
}

document.getElementById("registroformulario8").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("Nombre").value;
    let edad = document.getElementById("Edad").value;
    let peso = document.getElementById("Peso").value;
    let estatura = document.getElementById("Estatura").value;

    let paciente = new FormularioMedico(nombre, edad, peso, estatura);

    let nomError = paciente.validarNombre();
    let edaError = paciente.validarEdad();
    let pesError = paciente.validarPeso();
    let estError = paciente.validarEstatura();

    document.getElementById("nombreError").textContent = nomError;
    document.getElementById("edadError").textContent = edaError;
    document.getElementById("pesoError").textContent = pesError;
    document.getElementById("estaturaError").textContent = estError;

    if (nomError === "" && edaError === "" && pesError === "" && estError === "") {
        let imc = paciente.calcularIMC();
        let clasificacion = paciente.clasificarIMC(imc);

        let resultado = `Paciente: ${nombre}<br>IMC: ${imc.toFixed(2)}<br>Clasificación: ${clasificacion}`;
        document.getElementById("Mensaje").innerHTML = resultado;
        alert(`Registro médico completo.\nIMC: ${imc.toFixed(2)} (${clasificacion})`);
        document.getElementById("registroformulario8").reset();
    } else {
        document.getElementById("Mensaje").textContent = "Corrige los errores en el formulario";
    }
});
