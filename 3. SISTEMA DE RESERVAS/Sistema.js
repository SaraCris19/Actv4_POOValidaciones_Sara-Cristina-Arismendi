class sistemaReservas {
    constructor(Nombre, Fecha, Hora, Personas) {
        this.nombre = Nombre;
        this.fecha = Fecha;
        this.hora = Hora;
        this.personas = Personas;
    }

    validarNombre() {
        if (this.nombre.trim() === "") {
            return "El nombre es obligatorio";
        }
        return "";
    }

    validarFecha() {
        if (this.fecha === "") {
            return "La fecha es obligatoria";
        }
        return "";
    }

    validarHora() {
        if (this.hora === "") {
            return "La hora es obligatoria";
        }
        return "";
    }

    validarPersonas() {
        if (this.personas === "") {
            return "El número de personas es obligatorio";
        } else if (parseInt(this.personas) <= 0) {
            return "El número de personas debe ser un valor positivo";
        }
        return "";
    }   
}

document.getElementById("registroformulario3").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("Nombre").value;
    let fecha = document.getElementById("Fecha").value;
    let hora = document.getElementById("Hora").value;
    let personas = document.getElementById("NumP").value;

    let reserva = new sistemaReservas(nombre, fecha, hora, personas);
    
    let nameError = reserva.validarNombre();
    let dateError = reserva.validarFecha();
    let timeError = reserva.validarHora();
    let numberError = reserva.validarPersonas();

    document.getElementById("nameError").textContent = nameError;
    document.getElementById("dateError").textContent = dateError;
    document.getElementById("timeError").textContent = timeError;
    document.getElementById("numberError").textContent = numberError;
    
    if (nameError === "" && dateError === "" && timeError === "" && numberError === "") {
        alert("Reserva realizada con éxito");
        document.getElementById("Mensaje").textContent = "";
        
        document.getElementById("registroformulario3").reset();
    } else {
        document.getElementById("Mensaje").textContent = "Corrige los errores en el formulario";
    }
});
