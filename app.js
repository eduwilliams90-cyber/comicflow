const button = document.getElementById("openButton");
const file = document.getElementById("comicFile");

button.onclick = () => file.click();

file.onchange = async () => {

    const comic = file.files[0];

    if (!comic) return;

    const zip = await JSZip.loadAsync(comic);

    const images = Object.keys(zip.files)
        .filter(name =>
            /\.(jpg|jpeg|png|webp)$/i.test(name))
        .sort();

    console.log(images);

    if(images.length===0){
        alert("No se encontraron imágenes.");
        return;
    }

    const blob = await zip.file(images[0]).async("blob");

    const url = URL.createObjectURL(blob);

    document.body.innerHTML = `
        <img
            src="${url}"
            style="
                width:100%;
                height:100vh;
                object-fit:contain;
                background:black;
            ">
    `;

};