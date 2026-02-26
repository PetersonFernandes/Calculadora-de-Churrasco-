let mans = document.querySelector(".mans");
let womens = document.querySelector(".womens");
let kids = document.querySelector(".kid");
let resultado = document.querySelector("h2");
let calcular = document.querySelector(".calculo");

calcular.addEventListener("click", () => {
  let carneMan = mans.value;
  let carneWomen = womens.value;
  let carneKid = kids.value;

  let total = carneMan * 0.4 + carneWomen * 0.3 + carneKid * 0.2;

  resultado.textContent = `o total é de : ${total.toFixed(1)}kg`;

  if (total > 5) {
    resultado.classList.add("h2-bold");
    resultado.style.color = "red"; // Alerta de muita carne
  } else {
    resultado.classList.remove("h2-bold");
    resultado.style.color = "black";
  }

  mans.value = "";
  womens.value = "";
  kids.value = "";
});
