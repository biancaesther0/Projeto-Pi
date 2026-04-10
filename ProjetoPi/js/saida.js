const saidaForm = document.getElementById("saidaForm");
const quantidadeSaida = document.getElementById("quantidadeSaida");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const dataHoraSaida = document.getElementById("dataHoraSaida");

function formatarDataHoraAtual() {
  const agora = new Date();

  const dia = String(agora.getDate()).padStart(2, "0");
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const ano = agora.getFullYear();

  const horas = String(agora.getHours()).padStart(2, "0");
  const minutos = String(agora.getMinutes()).padStart(2, "0");
  const segundos = String(agora.getSeconds()).padStart(2, "0");

  return `${dia}/${mes}/${ano} ${horas}:${minutos}:${segundos}`;
}

function atualizarDataHora() {
  if (dataHoraSaida) {
    dataHoraSaida.value = formatarDataHoraAtual();
  }
}

if (increaseBtn && quantidadeSaida) {
  increaseBtn.addEventListener("click", () => {
    quantidadeSaida.value = Number(quantidadeSaida.value || 1) + 1;
  });
}

if (decreaseBtn && quantidadeSaida) {
  decreaseBtn.addEventListener("click", () => {
    const valorAtual = Number(quantidadeSaida.value || 1);
    if (valorAtual > 1) {
      quantidadeSaida.value = valorAtual - 1;
    }
  });
}

if (saidaForm) {
  saidaForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const produto = document.getElementById("produtoSaida").value.trim();
    const quantidade = quantidadeSaida.value.trim();

    if (!produto || !quantidade || Number(quantidade) < 1) {
      alert("Preencha o produto e informe uma quantidade válida.");
      return;
    }

    alert("Saída salva com sucesso! Depois vamos ligar isso ao banco de dados.");
    saidaForm.reset();
    quantidadeSaida.value = 1;
    atualizarDataHora();
  });
}

atualizarDataHora();
setInterval(atualizarDataHora, 1000);