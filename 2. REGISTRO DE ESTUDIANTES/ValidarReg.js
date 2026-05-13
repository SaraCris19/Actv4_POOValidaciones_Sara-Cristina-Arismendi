class Validador {
  constructor(nombre, correo, edad, programa){
    this.nombre = nombre;
    this.correo = correo;
    this.edad = edad;
    this.programa = programa;
  }

  validarNombre(){
    if(this.nombre === ""){
      return "El nombre es obligatorio";
    }
  }

  validarEdad(){
    if (this.edad === "") {
      return "La edad es obligatoria";
    } else if (this.edad <= 0){
      return "La edad es obligatoria";
    }else if (this.edad < 14){
      return "La edad debe ser mayor o igual a 14";
    }
  }

  validarEmail(){
    if (this.correo === "") {
      return "El correo es obligatorio";
    }else if (!this.correo.includes("@")) {
      return "El correo debe contener '@'";
    }
  }

  validarPrograma(){
    if(this.programa === ""){
      return "El programa de formación es obligatorio";
    }
  }
}

document.getElementById("registroformulario2").addEventListener("submit", function(event){
    event.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;
    let correo = document.getElementById("email").value;
    let programa = document.getElementById("programa").value;

    let validador = new Validador(nombre, correo, edad, programa);
    
    let nombreError = validador.validarNombre();
    let edadError = validador.validarEdad();
    let emailError = validador.validarEmail();
    let programaError = validador.validarPrograma(); 
   
    
    

    document.getElementById("nombreError").textContent = nombreError;
    document.getElementById("edadError").textContent = edadError;
    document.getElementById("emailError").textContent = emailError;
    document.getElementById("programaError").textContent = programaError;
    
    if (!nombreError && !edadError && !emailError && !programaError) {
      alert("Formulario enviado correctamente");
    }else{
        document.getElementById("Mensaje").textContent = "Por favor corrige los errores en el formulario";
    }
    

});