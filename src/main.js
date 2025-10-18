const app = document.getElementById('app'); // selecciona el contenedor principal

// Cabecera
const cabecera = document.createElement('h1');
cabecera.textContent = 'Hola desde proyecto en vite';
cabecera.style.color = 'purple';
app.appendChild(cabecera);

// Párrafo introductorio
const parrafo = document.createElement('p');
parrafo.textContent = 'Este es mi párrafo';
parrafo.style.color = 'red';
app.appendChild(parrafo);

// Lista de nombres disponibles (modificar aquí si quieres más nombres)
const nombres = ['José', 'Pedro', 'Kimberly', 'Nicole', 'Jeimy', 'Ana', 'María', 'Luis'];

// Función para obtener un nombre aleatorio de la lista
function obtenerNombreAleatorio(lista) {
  const idx = Math.floor(Math.random() * lista.length);
  return lista[idx];
}

// Al cargar la página, crear un bloque de bienvenida con un nombre aleatorio
const nombreUsuario = obtenerNombreAleatorio(nombres);

const contenido = `
  <div class="mensaje">
    <h2>Bienvenido a mi proyecto, ${nombreUsuario}!</h2>
    <p>Este proyecto se utiliza en Vite con JavaScript...</p>
  </div>
`;

const contenedor = document.createElement('div');
contenedor.innerHTML = contenido;
app.appendChild(contenedor);

// Nota: para cambiar los nombres modifica el array `nombres` arriba.

//EVENTOS
const htmlcontenedorCounter=` 
<div>
<h2>contador</h2>
<p id="valorcontador">0</p>
<button id="incrementar">Incrementar</button>
<button id="decrementar">Decrementar</button>
</div>`
const contenedorCounter=document.createElement('div');
contenedorCounter.innerHTML=htmlcontenedorCounter;
app.appendChild(contenedorCounter)

let contador=0;
console.log(contador);
const valorcontador=document.getElementById('valorcontador');
const botonIncrementar=document.getElementById('incrementar');
const botonDecrementar=document.getElementById('decrementar');

botonIncrementar.addEventListener('click',()=>{
    contador++;
    valorcontador.textContent=contador;
} )
botonDecrementar.addEventListener('click',()=>{
  contador--
  valorcontador.textContent=contador;
})

