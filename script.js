const form = document.querySelector(".busca");
const campo = document.getElementById("campo-busca");
const aviso = document.getElementById("sem-resultado");
const cards = document.querySelectorAll(".item-cardapio");
const fotos = document.querySelectorAll(".fotos-galeria img");

const limpar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function filtrar() {
  const termo = limpar(campo.value);
  let total = 0;

  const aplicar = (item, texto) => {
    const combina = limpar(texto).includes(termo);
    item.hidden = !combina;
    if (combina) total++;
  };

  cards.forEach((card) => aplicar(card, card.textContent));
  fotos.forEach((foto) => aplicar(foto, foto.alt));
  aviso.hidden = total > 0;
}

campo.addEventListener("input", filtrar);

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  filtrar();
  const soFotos = [...cards].every((c) => c.hidden) && total > 0;
  document.getElementById(soFotos ? "galeria" : "cardapio").scrollIntoView();
});