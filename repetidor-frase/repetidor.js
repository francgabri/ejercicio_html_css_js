let entrada = document.getElementById("inputProducto");
let botonAgregar = document.getElementById("btnGuardar");
let botonPagar = document.getElementById("btnPagar");
let resultado = document.getElementById("resultado");

let carrito = [];

botonAgregar.addEventListener("click",() =>{
   carrito.push(entrada.value);
});
botonPagar.addEventListener("click",()=>{
   resultado.textContent = "productos: "+ carrito;
   carrito =[];
})