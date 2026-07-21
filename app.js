alert("ComicFlow actualizado");

const button = document.getElementById("openButton");
const file = document.getElementById("comicFile");

const inicio = document.getElementById("inicio");
const visor = document.getElementById("visor");

const imagen = document.getElementById("pagina");
const contador = document.getElementById("contador");

const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");


let paginas = [];
let paginaActual = 0;



button.onclick = () => file.click();



file.onchange = async () => {

    const comic = file.files[0];

    if (!comic) return;


    const zip = await JSZip.loadAsync(comic);


    const archivos = Object.keys(zip.files)
        .filter(name =>
            /\.(jpg|jpeg|png|webp)$/i.test(name))
        .sort();


    if(archivos.length === 0){

        alert("No se encontraron imágenes.");

        return;
    }



    paginas = [];


    for (let archivo of archivos){

        const blob = await zip.file(archivo).async("blob");

        paginas.push(URL.createObjectURL(blob));

    }



    paginaActual = 0;


    inicio.style.display = "none";
    visor.style.display = "block";


    mostrarPagina();


};



function mostrarPagina(){


    imagen.src = paginas[paginaActual];


    contador.textContent =
    `Página ${paginaActual + 1} de ${paginas.length}`;


}



siguiente.onclick = () => {


    if(paginaActual < paginas.length - 1){

        paginaActual++;

        mostrarPagina();

    }


};



anterior.onclick = () => {


    if(paginaActual > 0){

        paginaActual--;

        mostrarPagina();

    }


};





document.addEventListener("keydown", (e)=>{


    if(e.key === "ArrowRight"){

        siguiente.click();

    }


    if(e.key === "ArrowLeft"){

        anterior.click();

    }


});
