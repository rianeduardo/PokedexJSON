# 📦 Pokédex CLI com JSON

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript&logoColor=black)

Projeto desenvolvido em JavaScript (Node.js) com o objetivo de simular uma **Pokédex interativa via terminal**, utilizando operações CRUD e persistência de dados em JSON.

---

## 👨‍💻 Autor

- **Rian Eduardo**

---

## 🏫 Contexto Acadêmico

Este projeto foi desenvolvido durante as aulas do professor Jorge Carneiro, no SENAI (Serviço Nacional de Aprendizagem Industrial), na disciplina de Back-End, com foco na introdução ao uso de arquivos JSON como forma de persistência de dados.

---

## 🎯 Objetivo

O objetivo principal do projeto é aplicar conceitos fundamentais de back-end, como:

- Manipulação de arquivos (`fs`)
- Entrada de dados via terminal
- Estruturas de dados (arrays e objetos)
- Operações CRUD (Create, Read, Update, Delete)
- Organização lógica de código

---

## 🧠 Conceito do Projeto

O sistema simula uma **Pokédex**, onde os pokémons são armazenados em um arquivo `pokedex.json`, organizados por tipo (fogo, água, grama, etc).

O usuário interage com o sistema via terminal, podendo:

- Cadastrar novos pokémons
- Listar pokémons por tipo
- Atualizar dados de um pokémon
- Remover pokémons (mandar para o "PC")

---

## 📂 Estrutura de Dados (JSON)

Exemplo da estrutura utilizada no `pokedex.json`:

```json
{
  "fogo": [],
  "agua": [],
  "grama": [],
  "normal": [],
  "psiquico": [],
  "pedra": [],
  "terrestre": [],
  "eletrico": [],
  "metal": [],
  "venenoso": []
}
```

Cada tipo contém uma lista de objetos com:

```json
{
  "nome": "Charmander",
  "geracao": 1
}
```

---

## ⚙️ Funcionalidades

### 📌 1. Cadastrar Pokémon (CREATE)

Permite adicionar um novo pokémon na pokedex:

- Nome
- Geração
- Tipo

➡️ O pokémon é inserido na lista correspondente dentro do JSON.

---

### 📌 2. Listar Pokédex (READ)

Permite visualizar os pokémons cadastrados:

- O usuário escolhe um tipo
- O sistema exibe todos os pokémons daquele tipo

---

### 📌 3. Atualizar Pokémon (UPDATE)

Permite editar um pokémon existente:

- Escolha do tipo
- Escolha do índice (posição)
- Novo nome e nova geração

➡️ O objeto é completamente substituído pelos novos dados.

---

### 📌 4. Mandar para o PC (DELETE)

Remove um pokémon da pokedex:

- Escolha do tipo
- Escolha do índice

➡️ O pokémon é removido da lista usando `splice()`.

---

## 🔧 Tecnologias Utilizadas

- JavaScript (Node.js)
- Módulo nativo `fs`
- Biblioteca `prompt-sync`
- JSON (armazenamento de dados)

---

## ▶️ Como Executar

### 1. Instale as dependências

```bash
npm install prompt-sync
```

---

### 2. Execute o projeto

```bash
node nome-do-arquivo.js
```

---

### 3. Interaja pelo terminal

O menu será exibido automaticamente:

```
1. Cadastrar pokémon
2. Mostrar pokedex
3. Atualizar pokémon
4. Mandar para o PC
5. Sair
```

---

## 🧩 Estrutura do Código

### 🔹 Funções Auxiliares

- `mostrarMenu()`
  - Exibe o menu principal

- `abrirPokedex()`
  - Lê o arquivo JSON e retorna os dados

- `salvarPokemons(pokemons)`
  - Salva os dados atualizados no JSON

- `escolherTipo()`
  - Permite ao usuário selecionar o tipo do pokémon

---

### 🔹 Funções CRUD

- `cadastrarPokemon()`
  - Cria e adiciona um novo pokémon

- `listarPokedex()`
  - Lista pokémons de um tipo específico

- `atualizarPokedex()`
  - Atualiza os dados de um pokémon existente

- `livrarPokemon()`
  - Remove um pokémon da pokedex

---

### 🔹 Loop Principal

```js
while (true)
```

- Mantém o programa rodando continuamente
- Executa ações com base na opção escolhida pelo usuário

---

## ⚠️ Observações

- O sistema assume que o arquivo `pokedex.json` já existe e está estruturado corretamente
- Algumas variáveis estão sem `let`/`const`, o que não é ideal em JavaScript moderno, mas foi mantido conforme o desenvolvimento original

---

## 🚀 Possíveis Melhorias Futuras

- Validação de entradas (nome, geração, tipo)
- Tratamento de erros do JSON
- Interface gráfica (GUI ou web)
- API REST com Express
- Sistema de busca por nome
- Tipagem com TypeScript

---

## 🧠 Aprendizados

Com esse projeto foi possível consolidar:

- Leitura e escrita de arquivos no Node.js
- Manipulação de JSON como banco de dados simples
- Estruturação de um sistema CRUD
- Organização de código em funções reutilizáveis
- Fluxo de execução com loop contínuo

---

By Rian Eduardo

github.com/rianeduardo
