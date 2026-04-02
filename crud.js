// CRUD JavaScript + JSON
// Dupla: Rian & Larissa | Turma B

// IMPORTS ==========================================================================================================================================
const fs = require("fs"); // Import para manipulação de arquivos no file-system
const prompt = require("prompt-sync")({ sigint: true }); // Import para os prompts, o sigint true nos permite dar CTRL + C para sair do processo sem crash

// FUNÇÕES AUXILIARES ===============================================================================================================================

function mostrarMenu() { // Mostra nosso menu apenas
    console.log("\n\n============ MENU DOS POKÉMON ============")
    console.log("| 1. Cadastrar pokémon na pokedex        |")
    console.log("| 2. Mostrar pokedex                     |")
    console.log("| 3. Atualizar pokémon da pokedex        |")
    console.log("| 4. Mandar pokémon para o PC            |")
    console.log("| 5. Sair                                |")
    console.log("==========================================")
}

function abrirPokedex() { // Lê os dados do JSON
    const pokedex = fs.readFileSync("pokedex.json", "utf-8"); // Lê e armazena o arquivo 'pokedex.json' na constante pokedex
    return JSON.parse(pokedex || "[]"); // Transforma o nosso JSON em uma array. Caso o JSON esteja vazio, retorna um array vazio
}

function salvarPokemons(pokemons) { // Salva os pokemons na pokedex (dados no JSON)
    fs.writeFileSync("pokedex.json", JSON.stringify(pokemons, null, 2)); // Escreve os novos pokemons na pokedex
}

function escolherTipo() { // Escolha do tipo do pokémon, para granularidade
    console.log("\n\n=========== ESCOLHA DE TIPAGEM ===========")
    console.log("| 1. Fogo                                |")
    console.log("| 2. Água                                |")
    console.log("| 3. Grama                               |")
    console.log("| 4. Normal                              |")
    console.log("| 5. Psíquico                            |")
    console.log("| 6. Pedra                               |")
    console.log("| 7. Terrestre                           |")
    console.log("| 8. Elétrico                            |")
    console.log("| 9. Metal                               |")
    console.log("| 10. Venenoso                           |")
    console.log("==========================================")

    const opcao = parseInt(prompt(""));

    // Switch das opções, cada uma retorna o exato nome da chave do tipo no JSON
    switch (opcao) {
        case 1:
            return 'fogo'
        case 2:
            return 'agua'
        case 3:
            return 'grama'
        case 4:
            return 'normal'
        case 5:
            return 'psiquico'
        case 6:
            return 'pedra'
        case 7:
            return 'terrestre'
        case 8:
            return 'eletrico'
        case 9:
            return 'metal'
        case 10:
            return 'venenoso'
        default:
            console.log("[ERRO! OPÇÃO INVÁLIDA]")
            break;
    }

    console.log("[ERRO! OPÇÃO INVÁLIDA, ESCOLHA UM NÚMERO INTEIRO (1-10)]");
    return null;
}

// FUNÇÕES CRUD (Create, Read, Update, Delete) ======================================================================================================

// CREATE
function cadastrarPokemon() {
    pokedex = abrirPokedex(); // Baixa os dados no JSON em pokedex

    // Dados do pokémon
    const nome = prompt("Digite o nome do pokémon: ");
    const geracao = parseInt(prompt("Digite a geração do pokémon: "));
    const tipo = escolherTipo();

    // Cria um novo pokémon
    const novoPokemon = { nome, geracao };

    // Coloca na array do respectivo tipo
    pokedex[tipo].push(novoPokemon);
    salvarPokemons(pokedex); // Salva o estado atual da pokedex, que foi adicionado o novo pokémon
    console.log(`[POKÉMON CADASTRADO COM SUCESSO]`);
}

// READ
function listarPokedex() {
    const pokedex = abrirPokedex(); // Baixa os dados no JSON em pokedex

    tipo = escolherTipo(); // Escolha de tipagem

    console.log(`\n\nPokémons do tipo ${tipo}:`);
    pokedex[tipo].forEach((pokemon, index) => { // Para cada pokemon na array do tipo escolhido, armazene index e o pokémon
        console.log(`${index + 1}. ${pokemon.nome} (Geração ${pokemon.geracao})`); // Printa ID, nome e geração do pokémon
    });

}

// UPDATE
function atualizarPokedex() {
    const pokedex = abrirPokedex(); // Baixa os dados no JSON em pokedex

    tipo = escolherTipo(); // Escolha de tipagem
    index = parseInt(prompt("Digite o número do pokémon que deseja atualizar: ")) - 1; // Escolha do ID do pokémon que vai sofrer a atualização

    if (pokedex[tipo][index]) { // Se o pokémon existir
        // Dados do pokémon
        const nome = prompt("Digite o novo nome do pokémon: ");
        const geracao = parseInt(prompt("Digite a nova geração do pokémon: "));
        pokedex[tipo][index] = { nome, geracao }; // Atualiza
        salvarPokemons(pokedex); // Salva
        console.log(`[POKÉMON ATUALIZADO COM SUCESSO]`);
    } else {
        console.log(`[ERRO! POKÉMON NÃO ENCONTRADO]`);
    }
}

// DELETE
function livrarPokemon() { 
    const pokedex = abrirPokedex(); // Baixa os dados no JSON em pokedex

    tipo = escolherTipo(); // Escolha de tipagem
    index = parseInt(prompt("Digite o número do pokémon que deseja mandar para o PC: ")) - 1; // Escolha do ID do pokémon que vai sofrer a atualização

    if (pokedex[tipo] && pokedex[tipo][index]) {
        pokedex[tipo].splice(index, 1);
        salvarPokemons(pokedex);
        console.log(`[POKÉMON MANDADO PARA O PC COM SUCESSO]`);
    } else {
        console.log(`[ERRO! POKÉMON NÃO ENCONTRADO]`);
    }

}

// EXECUÇÃO =========================================================================================================================================

while (true) {
    mostrarMenu();
    const opcao = parseInt(prompt(""));

    switch (opcao) {
        case 1:
            cadastrarPokemon();
            break;
        case 2:
            listarPokedex();
            break;
        case 3:
            atualizarPokedex();
            break;
        case 4:
            livrarPokemon();
            break;
        case 5:
            console.log("[SAINDO...]");
            process.exit(0);
        default:
            console.log("[ERRO! OPÇÃO INVÁLIDA, ESCOLHA UM NÚMERO INTEIRO (1-5)]");
            break;
    }
}