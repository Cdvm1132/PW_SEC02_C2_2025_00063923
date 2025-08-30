document.addEventListener("DOMContentLoaded", () => {

  const botonDistribucion = document.getElementById("btnDistribucion");
  const botonTitulo = document.getElementById("btnTitulo");
  const botonColores = document.getElementById("btnColores");
  const botonImagen = document.getElementById("btnImagen");
  const contenido = document.getElementById("contenido");   
  const tituloPagina = document.getElementById("titulo-pagina");     

  let enFilas = false;
  let tituloCambiado = false;
  let coloresCambiados = false;

  botonDistribucion.addEventListener("click", () => {
    contenido.classList.toggle("en-filas");
enFilas = !enFilas;
botonDistribucion.textContent = enFilas ? "Cambiar a columnas" : "Cambiar a filas";
  });

  botonTitulo.addEventListener("click", () => {
    if (!tituloCambiado) {
      tituloPagina.textContent = "HTML & CSS: Curso práctico avanzado";
    } else {
      tituloPagina.textContent = "University Demo";
    }
    tituloCambiado = !tituloCambiado;
  });
 botonColores.addEventListener("click", () => {
    const imformacion_pais = document.querySelectorAll(".imformacion");
    imformacion_pais.forEach(imformacion_pais => {
      if (!coloresCambiados) {
        imformacion_pais.querySelector("h2").style.color = "#007BFF"
        imformacion_pais.querySelectorAll("p").forEach(p => p.style.color = "#FF6600"); 
      } else {
        imformacion_pais.querySelector("h2").style.color = "black"; 
        imformacion_pais.querySelectorAll("p").forEach(p => p.style.color = "black");
      }
    });
    coloresCambiados = !coloresCambiados;
  });
const contenedorImagen = document.getElementById("contenedor-imagen");

botonImagen.addEventListener("click", function() {
if (!contenedorImagen.querySelector("img")) {
        const nuevaImagen = document.createElement("img");
        nuevaImagen.src = "img/dark-souls.jpg";
        nuevaImagen.style.width = "150px";
        nuevaImagen.style.marginTop = "10px";
        nuevaImagen.style.borderRadius = "10px";
        nuevaImagen.style.boxShadow = "0px 0px 10px black";

        contenedorImagen.appendChild(nuevaImagen);
    }
});
});
