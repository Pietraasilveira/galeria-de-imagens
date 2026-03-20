function trocarImagem(elemento){

    let imagemGrande = document.getElementById("imagemGrande");

    imagemGrande.src = elemento.src.replace("150/100", "600/400");
}