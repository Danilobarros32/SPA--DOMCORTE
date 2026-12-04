// Lista de serviços da barbearia
const servicos = [
    {
        nome: "Corte de cabelo",
        descricao: "Corte moderno ou clássico, finalizado com lavagem e penteado.",
        preco: 40
    },
    {
        nome: "Barba",
        descricao: "Barba aparada e modelada na navalha, com toalha quente.",
        preco: 30
    },
    {
        nome: "Corte + barba",
        descricao: "Combo completo de corte de cabelo e barba com valor especial.",
        preco: 60
    },
    {
        nome: "Design de sobrancelha",
        descricao: "Limpeza e alinhamento das sobrancelhas para um visual natural.",
        preco: 15
    },
    {
        nome: "Pigmentação",
        descricao: "Disfarça falhas no cabelo ou na barba para um acabamento uniforme.",
        preco: 35
    },
    {
        nome: "Hidratação capilar",
        descricao: "Tratamento que devolve maciez, brilho e saúde aos fios.",
        preco: 30
    }
];

// Recebe um serviço e retorna o card pronto
function criarCardServico(servico) {
    const card = document.createElement("article");
    card.classList.add("card-servico");

    // Formata o preço no padrão brasileiro (ex.: R$ 40,00)
    const precoFormatado = "R$ " + servico.preco.toFixed(2).replace(".", ",");

    card.innerHTML = `
        <h3 class="nome-servico">${servico.nome}</h3>
        <p class="descricao-servico">${servico.descricao}</p>
        <p class="preco-servico">${precoFormatado}</p>
        <button class="botao-agendar">Agendar horário</button>
    `;

    // Ao clicar no botão, mostra o serviço escolhido
    const botaoAgendar = card.querySelector(".botao-agendar");
    botaoAgendar.addEventListener("click", function () {
        alert("Você escolheu o serviço: " + servico.nome);
    });

    return card;
}

// Percorre a lista de serviços e adiciona os cards na página
function exibirServicos() {
    const listaServicos = document.getElementById("lista-servicos");

    servicos.forEach(function (servico) {
        const card = criarCardServico(servico);
        listaServicos.appendChild(card);
    });
}

// Exibe os serviços ao carregar a página
exibirServicos();
