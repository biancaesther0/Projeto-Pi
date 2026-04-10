const generateCodeBtn = document.getElementById("generateCodeBtn");
const codigoProduto = document.getElementById("codigoProduto");
const productForm = document.getElementById("productForm");

function gerarCodigoProduto() {
  const numero = Math.floor(Math.random() * 99999) + 1;
  return String(numero).padStart(5, "0");
}

if (generateCodeBtn && codigoProduto) {
  generateCodeBtn.addEventListener("click", () => {
    codigoProduto.value = gerarCodigoProduto();
  });
}

if (productForm) {
  productForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nomeProduto").value.trim();
    const codigo = document.getElementById("codigoProduto").value.trim();
    const estoque = document.getElementById("estoqueAtual").value.trim();

    if (!nome || !codigo || !estoque) {
      alert("Preencha nome, gere o código e informe o estoque.");
      return;
    }

    alert("Produto salvo com sucesso! Depois vamos ligar isso ao banco de dados.");
    productForm.reset();
    codigoProduto.value = "";
    document.getElementById("estoqueMinimo").value = 5;
  });
}