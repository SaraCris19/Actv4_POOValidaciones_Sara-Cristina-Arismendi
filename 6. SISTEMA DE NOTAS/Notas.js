class SistemaNotas {
    constructor(nombre, nota1, nota2, nota3) {
        this.nombre = nombre;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
    }

    validarNombre() {
        if (this.nombre.trim() === "") {
            return "El nombre es obligatorio";
        }
        return "";
    }

    validarNota(nota) {
        if (nota === "") {
            return "La nota es obligatoria";
        }
        let valorNota = parseFloat(nota);
        if (isNaN(valorNota) || valorNota < 0 || valorNota > 5) {
            return "Las notas deben estar entre 0 y 5";
        }
        return "";
    }

    calcularPromedio() {
        let n1 = parseFloat(this.nota1) || 0;
        let n2 = parseFloat(this.nota2) || 0;
        let n3 = parseFloat(this.nota3) || 0;
        return (n1 + n2 + n3) / 3;
    }

    obtenerEstado(promedio) {
        if (promedio >= 3.0) {
            return "Aprobado";
        }
        return "Reprobado";
    }
}

document.getElementById("registroformulario5").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("Nombre").value;
    let nota1 = document.getElementById("Nota1").value;
    let nota2 = document.getElementById("Nota2").value;
    let nota3 = document.getElementById("Nota3").value;

    let sistema = new SistemaNotas(nombre, nota1, nota2, nota3);

    let nameError = sistema.validarNombre();
    let n1Error = sistema.validarNota(nota1);
    let n2Error = sistema.validarNota(nota2);
    let n3Error = sistema.validarNota(nota3);

    document.getElementById("nameError").textContent = nameError;
    document.getElementById("nota1Error").textContent = n1Error;
    document.getElementById("nota2Error").textContent = n2Error;
    document.getElementById("nota3Error").textContent = n3Error;

    if (nameError === "" && n1Error === "" && n2Error === "" && n3Error === "") {
        let promedio = sistema.calcularPromedio();
        let estado = sistema.obtenerEstado(promedio);
        
        let resultadoTexto = `Estudiante: ${nombre} | Promedio: ${promedio.toFixed(2)} | Estado: ${estado}`;
        
        document.getElementById("Mensaje").textContent = resultadoTexto;
        alert(resultadoTexto);
    } else {
        document.getElementById("Mensaje").textContent = "Corrige los errores en el formulario antes de procesar.";
    }
});
