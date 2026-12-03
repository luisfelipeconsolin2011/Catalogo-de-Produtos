const listaProdutos = document.getElementById("listaProdutos");
const quantidadeProdutos = document.getElementById("quantidadeProdutos");
const campoPesquisa = document.getElementById("campoPesquisa");
const modalCorpo = document.getElementById("modalCorpo");
const btnConfirmar = document.getElementById("btnConfirmar");
const modalCompra = new bootstrap.Modal(document.getElementById("modalCompra"));

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarProdutos(lista) {
    quantidadeProdutos.innerText = lista.length + " produto(s)";

    if (lista.length === 0) {
        listaProdutos.innerHTML =
            '<div class="col-12"><div class="alert alert-warning text-center">Nenhum produto encontrado.</div></div>';
        return;
    }

    listaProdutos.innerHTML = lista.map(function (produto) {
        const indice = produtos.indexOf(produto);

        return `
        <div class="col-12 col-md-6 col-lg-4">
            <article class="card h-100">
                <div class="icone">
                    <img src="${produto.icone}" alt="${produto.nome}">
                </div>
                <div class="card-body d-flex flex-column">
                    <span class="categoria align-self-start">${produto.categoria}</span>
                    <h2 class="card-title">${produto.nome}</h2>
                    <p class="card-text text-secondary">${produto.descricao}</p>
                    <p class="preco mt-auto">${formatarPreco(produto.preco)}</p>
                    <button class="btn btn-warning btn-lg fw-bold" onclick="comprar(${indice})">
                        Comprar
                    </button>
                </div>
            </article>
        </div>`;
    }).join("");
}

let produtoSelecionado = null;

function comprar(indice) {
    produtoSelecionado = produtos[indice];
    modalCorpo.innerHTML = `Deseja comprar <strong>${produtoSelecionado.nome}</strong>
                            por <strong>${formatarPreco(produtoSelecionado.preco)}</strong>?`;
    modalCompra.show();
}

btnConfirmar.addEventListener("click", function () {
    modalCorpo.innerHTML = `🎉 Parabéns pela compra de <strong>${produtoSelecionado.nome}</strong>!`;
    btnConfirmar.classList.add("d-none");
});

document.getElementById("modalCompra").addEventListener("hidden.bs.modal", function () {
    btnConfirmar.classList.remove("d-none");
});

campoPesquisa.addEventListener("input", function () {
    const texto = campoPesquisa.value.toLowerCase();

    const filtrados = produtos.filter(function (p) {
        return p.nome.toLowerCase().includes(texto) ||
               p.descricao.toLowerCase().includes(texto) ||
               p.categoria.toLowerCase().includes(texto);
    });

    mostrarProdutos(filtrados);
});

mostrarProdutos(produtos);