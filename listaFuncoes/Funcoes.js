
//========================================================================================================
// Exercicio 1
//========================================================================================================

const curso = {
    id: 1,
    titulo: "Engenharia de Software",
    cargaHoraria: 80,

    professor: {
        nome: "Vitória",
        email: "vitoria@email.com"
    },

    disciplinas: [
        {
            nome: "Java",
            semestre: 1
        },
        {
            nome: "Banco de Dados",
            semestre: 2
        }
    ]
};

//========================================================================================================
// Exercicio 4
//========================================================================================================

const entradaJson = `{"cliente": "Carlos", "ativo": true, "desconto": 0.1, "valorTotal": 200.0}`;

const pedido = JSON.parse(entradaJson);

pedido.valorFinal = pedido.valorTotal - (pedido.valorTotal * pedido.desconto);

const resultadoJson = JSON.stringify(pedido);

//===========================================================================================================
// Exercicio 5
//===========================================================================================================

const calcularImposto = valor => valor * 0.15;

const saudar = (nome, horario) => `Bom ${horario}, ${nome}!`;

const ePar = numero => numero % 2 === 0;

//==============================================================================================================
// Exercicio 6
//=============================================================================================================

function executar() {
    const taxa = 1.05;
    return "Calculando";
}

//===============================================================================================================
// Exercicio 7
//===============================================================================================================

const processarValor = (operacao, a, b) => operacao(a, b);

const multiplicar = (a, b) => a * b;

const maior = (a, b) => a > b ? a : b;

//====================================================================================================================
// Exercicio 8
//====================================================================================================================

const calcularTotalPedido = pedido =>
    pedido.items.reduce((total, item) => total + (item.preco * item.quantidade), 0);

const obj3 = {
    items: [
        {
            nome: "Monitor",
            preco: 600,
            quantidade: 2
        },
        {
            nome: "Teclado",
            preco: 499.99,
            quantidade: 1
        }
    ]
};
