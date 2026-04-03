// CRUD JavaScript + JSON
// Dupla: Rian & Larissa | Turma B

// IMPORTS ==========================================================================================================================================

const fs = require("fs"); 
// Import do módulo nativo "fs" (file system)
// Ele serve para manipular arquivos do sistema, então aqui usamos ele para:
// - ler o arquivo pokedex.json
// - escrever/salvar alterações no pokedex.json
// Basicamente, é ele que faz a ponte entre nosso programa e o JSON salvo no computador

const prompt = require("prompt-sync")({ sigint: true }); 
// Import da biblioteca prompt-sync, usada para receber dados digitados no terminal
// O { sigint: true } permite que o usuário use CTRL + C para encerrar o processo sem quebrar tudo
// Então esse prompt é o que deixa o programa interativo


// FUNÇÕES AUXILIARES ===============================================================================================================================

function mostrarMenu() { 
    // Essa função existe só para exibir o menu principal do sistema
    // Separar isso numa função ajuda a organizar melhor o código
    // e evita repetir esses console.log toda hora no loop principal

    console.log("\n\n============ MENU DOS POKÉMON ============")
    console.log("| 1. Cadastrar pokémon na pokedex        |")
    console.log("| 2. Mostrar pokedex                     |")
    console.log("| 3. Atualizar pokémon da pokedex        |")
    console.log("| 4. Mandar pokémon para o PC            |")
    console.log("| 5. Sair                                |")
    console.log("==========================================")
}

function abrirPokedex() { 
    // Essa função é responsável por abrir o arquivo pokedex.json e ler os dados salvos nele
    // Em outras palavras, sempre que a gente precisa acessar os pokémons cadastrados,
    // é essa função que "baixa" as informações do JSON para dentro do programa

    const pokedex = fs.readFileSync("pokedex.json", "utf-8"); 
    // Lê o conteúdo do arquivo pokedex.json como texto (string)
    // O "utf-8" define a codificação da leitura, pra garantir que o conteúdo venha legível
    // O resultado dessa leitura é armazenado na constante pokedex

    return JSON.parse(pokedex || "[]"); 
    // JSON.parse converte a string JSON para estrutura JavaScript de verdade
    // Exemplo:
    // antes -> texto puro
    // depois -> objeto/arrays que o programa consegue manipular normalmente
    // O "pokedex || []" serve como fallback caso o conteúdo venha vazio
}

function salvarPokemons(pokemons) { 
    // Essa função faz o caminho inverso da abrirPokedex()
    // Em vez de ler, ela salva os dados atualizados no arquivo JSON

    fs.writeFileSync("pokedex.json", JSON.stringify(pokemons, null, 2)); 
    // JSON.stringify converte o objeto/array JavaScript novamente para texto JSON
    // O null, 2 serve para formatar o JSON bonitinho com indentação de 2 espaços
    // writeFileSync escreve esse conteúdo no arquivo pokedex.json
    // Ou seja, aqui acontece o salvamento definitivo dos dados
}

function escolherTipo() { 
    // Essa função mostra um submenu com as tipagens disponíveis
    // e devolve o nome exato da chave correspondente no JSON
    // Isso é importante porque no arquivo os pokémons estão separados por tipo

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
    // Recebe o valor digitado pelo usuário no terminal
    // parseInt converte a entrada para número inteiro
    // Exemplo: se o usuário digitar "3", isso vira o número 3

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
    // Caso o usuário digite algo fora das opções válidas,
    // o programa avisa que a entrada foi incorreta

    return null;
    // Retorna null para sinalizar que nenhum tipo válido foi escolhido
}


// FUNÇÕES CRUD (Create, Read, Update, Delete) ======================================================================================================


// CREATE
function cadastrarPokemon() {
    pokedex = abrirPokedex(); 
    // Carrega os dados atuais do arquivo JSON para a variável pokedex
    // Isso é importante porque, antes de cadastrar um novo pokémon,
    // a gente precisa ter acesso ao estado atual da pokedex

    // Dados do pokémon
    const nome = prompt("Digite o nome do pokémon: ");
    // Recebe o nome do novo pokémon

    const geracao = parseInt(prompt("Digite a geração do pokémon: "));
    // Recebe a geração do pokémon e converte para número inteiro

    const tipo = escolherTipo();
    // Chama a função de tipagem para descobrir em qual categoria esse pokémon será armazenado

    // Cria um novo pokémon
    const novoPokemon = { nome, geracao };
    // Cria um objeto com os dados informados
    // Esse objeto representa o novo pokémon que será adicionado na pokedex

    // Coloca na array do respectivo tipo
    pokedex[tipo].push(novoPokemon);
    // Acessa a lista do tipo escolhido dentro da pokedex
    // e adiciona o novo pokémon ao final dessa array com push()

    salvarPokemons(pokedex); 
    // Salva novamente a pokedex, agora já com o novo pokémon incluído

    console.log(`[POKÉMON CADASTRADO COM SUCESSO]`);
    // Mensagem final de confirmação para o usuário
}


// READ
function listarPokedex() {
    const pokedex = abrirPokedex(); 
    // Lê os dados atuais da pokedex no JSON

    tipo = escolherTipo(); 
    // Usuário escolhe qual tipagem deseja visualizar
    // Assim o sistema mostra só uma parte da pokedex por vez, e não tudo misturado

    console.log(`\n\nPokémons do tipo ${tipo}:`);
    // Mostra um título antes da listagem, indicando qual categoria está sendo exibida

    pokedex[tipo].forEach((pokemon, index) => { 
        // Percorre a array correspondente ao tipo escolhido
        // forEach vai passar por cada pokémon dessa lista
        // pokemon = objeto atual da vez
        // index = posição dele dentro da array

        console.log(`${index + 1}. ${pokemon.nome} (Geração ${pokemon.geracao})`); 
        // Exibe o pokémon formatado no terminal
        // index + 1 é usado porque pro usuário fica mais intuitivo começar em 1 e não em 0
        // Também mostra nome e geração
    });

}


// UPDATE
function atualizarPokedex() {
    const pokedex = abrirPokedex(); 
    // Lê a pokedex atual no JSON para poder editar os dados

    tipo = escolherTipo(); 
    // Usuário escolhe de qual tipo está o pokémon que ele quer atualizar

    index = parseInt(prompt("Digite o número do pokémon que deseja atualizar: ")) - 1; 
    // Usuário digita o número do pokémon mostrado na lista
    // O -1 é necessário porque a lista mostrada começa em 1,
    // mas as posições reais do array começam em 0

    if (pokedex[tipo][index]) { 
        // Verifica se realmente existe um pokémon naquela posição
        // Se existir, o sistema continua a atualização
        // Se não existir, mostra erro

        // Dados do pokémon
        const nome = prompt("Digite o novo nome do pokémon: ");
        // Recebe o novo nome que substituirá o antigo

        const geracao = parseInt(prompt("Digite a nova geração do pokémon: "));
        // Recebe a nova geração que substituirá a antiga

        pokedex[tipo][index] = { nome, geracao }; 
        // Substitui completamente o objeto antigo por um novo objeto com os novos dados
        // Ou seja, aqui acontece a atualização em si

        salvarPokemons(pokedex); 
        // Salva a pokedex já atualizada no arquivo JSON

        console.log(`[POKÉMON ATUALIZADO COM SUCESSO]`);
        // Mensagem de sucesso
    } else {
        console.log(`[ERRO! POKÉMON NÃO ENCONTRADO]`);
        // Se a posição informada não existir, exibe erro
    }
}


// DELETE
function livrarPokemon() { 
    const pokedex = abrirPokedex(); 
    // Lê os dados atuais do JSON para poder remover um pokémon

    tipo = escolherTipo(); 
    // Usuário escolhe a tipagem em que o pokémon está armazenado

    index = parseInt(prompt("Digite o número do pokémon que deseja mandar para o PC: ")) - 1; 
    // Usuário informa o número do pokémon que deseja remover da pokedex
    // Novamente usamos -1 porque array começa do 0 internamente

    if (pokedex[tipo] && pokedex[tipo][index]) {
        // Verifica duas coisas:
        // 1. se a tipagem existe
        // 2. se existe um pokémon naquela posição escolhida

        pokedex[tipo].splice(index, 1);
        // splice remove elementos da array
        // Aqui ele remove 1 elemento a partir do índice informado
        // Ou seja, o pokémon escolhido sai da pokedex

        salvarPokemons(pokedex);
        // Salva o novo estado da pokedex sem o pokémon removido

        console.log(`[POKÉMON MANDADO PARA O PC COM SUCESSO]`);
        // Mensagem temática de sucesso
    } else {
        console.log(`[ERRO! POKÉMON NÃO ENCONTRADO]`);
        // Caso o índice ou tipo não batam com nada existente
    }

}


// EXECUÇÃO =========================================================================================================================================

while (true) {
    // Loop infinito principal do programa
    // Ele mantém o menu rodando continuamente até o usuário escolher sair

    mostrarMenu();
    // Exibe o menu em toda nova iteração do loop

    const opcao = parseInt(prompt(""));
    // Recebe a opção digitada pelo usuário no menu principal
    // parseInt converte para inteiro pra poder usar no switch

    switch (opcao) {
        case 1:
            cadastrarPokemon();
            // Chama a função CREATE
            break;
        case 2:
            listarPokedex();
            // Chama a função READ
            break;
        case 3:
            atualizarPokedex();
            // Chama a função UPDATE
            break;
        case 4:
            livrarPokemon();
            // Chama a função DELETE
            break;
        case 5:
            console.log("[SAINDO...]");
            // Mensagem de encerramento

            process.exit(0);
            // Encerra o programa manualmente com código de sucesso
        default:
            console.log("[ERRO! OPÇÃO INVÁLIDA, ESCOLHA UM NÚMERO INTEIRO (1-5)]");
            // Caso o usuário digite qualquer valor fora do menu
            break;
    }
}
