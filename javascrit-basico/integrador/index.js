let productos = [];

let btnCafe = document.getElementById("cafe-btn");
let btnManzana = document.getElementById("manzana-btn");
let btnMagdalena = document.getElementById("magdalena-btn");
let btnMedialuna = document.getElementById("medialunas-btn");
let btnBanana = document.getElementById("banana-btn");
let total = document.getElementById("total");
let carrito = document.getElementById("carrito");
let vaciar = document.getElementById("vaciar");

function agregarProducto(nombre){
    
    let nuevoDiv = document.createElement("div");
    nuevoDiv.className = "carrito-element" 
    nuevoDiv.textContent = nombre; 
    carrito.appendChild(nuevoDiv); 
}

let contador = 0;

btnCafe.addEventListener("click",()=>{
     agregarProducto("cafe");
     contador = contador + 20;
     total.textContent = "total: $"+contador;
     
});

btnManzana.addEventListener("click",()=>{
    agregarProducto("manzana");
    contador = contador + 5;                                        
    total.textContent = "total: $"+contador;
});

btnMagdalena.addEventListener("click",()=>{
    agregarProducto("magdalena");
    contador = contador + 7;
    total.textContent = "total: $"+contador;
});

btnMedialuna.addEventListener("click",()=>{
    agregarProducto("medialuna");
    contador = contador + 15;
    total.textContent = "total: $"+contador;
});

btnBanana.addEventListener("click",()=>{
    agregarProducto("banana");
    contador = contador + 10;
    total.textContent = "total: $"+contador;
});

vaciar.addEventListener("click",()=>{
    productos = [];
})