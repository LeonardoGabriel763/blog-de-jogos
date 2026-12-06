const botaoCurtir = document.getElementById("curtir");
const contador = document.getElementById("contador");

botaoCurtir.addEventListener("click", function () {
  contador.textContent = Number(contador.textContent) + 1;
});

function curtirPost(botao) {
  const numero = botao.querySelector("span");
  numero.textContent = Number(numero.textContent) + 1;
}
