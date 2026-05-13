class TiendaVirtual {
    constructor(producto, precio, cantidad) {
        this.producto = producto;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    validarProducto() {
        if (this.producto.trim() === "") {
            return "El producto es obligatorio";
        }
        return "";
    }

    validarPrecio() {
        if (this.precio === "") {
            return "El precio es obligatorio";
        }
        if (parseFloat(this.precio) <= 0) {
            return "El precio debe ser válido y mayor a 0";
        }
        return "";
    }

    validarCantidad() {
        if (this.cantidad === "") {
            return "La cantidad es obligatoria";
        }
        if (parseInt(this.cantidad) <= 0) {
            return "La cantidad debe ser positiva";
        }
        return "";
    }

    calcularSubtotal() {
        return parseFloat(this.precio) * parseInt(this.cantidad);
    }

    calcularIva(subtotal) {
        return subtotal * 0.19;
    }

    calcularTotal(subtotal, iva) {
        return subtotal + iva;
    }
}

document.getElementById("registroformulario7").addEventListener("submit", function(event) {
    event.preventDefault();

    let producto = document.getElementById("Producto").value;
    let precio = document.getElementById("Precio").value;
    let cantidad = document.getElementById("Cantidad").value;

    let compra = new TiendaVirtual(producto, precio, cantidad);

    let prodError = compra.validarProducto();
    let precError = compra.validarPrecio();
    let cantError = compra.validarCantidad();

    document.getElementById("productoError").textContent = prodError;
    document.getElementById("precioError").textContent = precError;
    document.getElementById("cantidadError").textContent = cantError;

    if (prodError === "" && precError === "" && cantError === "") {
        let subtotal = compra.calcularSubtotal();
        let iva = compra.calcularIva(subtotal);
        let total = compra.calcularTotal(subtotal, iva);

        let resultado = `Compra realizada: ${producto}<br>Subtotal: $${subtotal.toFixed(2)}<br>IVA (19%): $${iva.toFixed(2)}<br>Total: $${total.toFixed(2)}`;
        document.getElementById("Mensaje").innerHTML = resultado;
        alert(`Compra exitosa.\nTotal a pagar: $${total.toFixed(2)}`);
        document.getElementById("registroformulario7").reset();
    } else {
        document.getElementById("Mensaje").textContent = "Corrige los errores en el formulario";
    }
});
