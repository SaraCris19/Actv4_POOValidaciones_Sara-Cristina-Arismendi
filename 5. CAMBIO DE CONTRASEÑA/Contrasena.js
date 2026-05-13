class CambioContrasena {
    constructor(actual, nueva, confirmar) {
        this.actual = actual;
        this.nueva = nueva;
        this.confirmar = confirmar;
    }

    validarActual() {
        if (this.actual.trim() === "") {
            return "La contraseña actual es obligatoria";
        }
        return "";
    }

    validarNueva() {
        if (this.nueva.length < 8) {
            return "La contraseña debe tener mínimo 8 caracteres";
        }
        return "";
    }

    validarCoincidencia() {
        if (this.confirmar === "") {
            return "Debe confirmar la contraseña";
        }
        if (this.nueva !== this.confirmar) {
            return "Las contraseñas no coinciden";
        }
        return "";
    }
}

document.getElementById("registroformulario6").addEventListener("submit", function(event) {
    event.preventDefault();

    let actual = document.getElementById("Actual").value;
    let nueva = document.getElementById("Nueva").value;
    let confirmar = document.getElementById("Confirmar").value;

    let gestion = new CambioContrasena(actual, nueva, confirmar);

    let actualError = gestion.validarActual();
    let nuevaError = gestion.validarNueva();
    let confirmarError = gestion.validarCoincidencia();

    document.getElementById("actualError").textContent = actualError;
    document.getElementById("nuevaError").textContent = nuevaError;
    document.getElementById("confirmarError").textContent = confirmarError;

    if (actualError === "" && nuevaError === "" && confirmarError === "") {
        document.getElementById("Mensaje").textContent = "Contraseña cambiada con éxito";
        alert("Contraseña cambiada con éxito");
        document.getElementById("registroformulario6").reset();
    } else {
        document.getElementById("Mensaje").textContent = "Corrige los errores en el formulario";
    }
});
