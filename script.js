// 1. URL da API do Rick and Morty para obter personagens
const API_URL = 'https://rickandmortyapi.com/api/character';
const container = document.querySelector('.character-cards-container');

// Função principal para buscar e exibir os dados
function fetchCharacters() {
    // Uso do 'fetch' (OBRIGATÓRIO) para fazer a requisição HTTP
    fetch(API_URL)
        .then(response => {
            // Verifica se a resposta foi bem-sucedida
            if (!response.ok) {
                throw new Error(`Erro de HTTP! Status: ${response.status}`);
            }
            // Usa '.json()' para converter a resposta para um objeto JavaScript
            return response.json();
        })
        .then(data => {
            // A API de Rick and Morty retorna os personagens dentro de 'data.results'
            const characters = data.results;
            
            // Chama a função para criar os cards dinamicamente
            createCharacterCards(characters);
        })
        .catch(error => {
            // Trata erros de conexão ou da API
            console.error('Houve um problema com a operação fetch:', error);
            container.innerHTML = '<p class="error-message">Não foi possível carregar os dados dos personagens.</p>';
        });
}

// Função para criar e adicionar os cards no DOM (OBRIGATÓRIO)
function createCharacterCards(characters) {
    // Itera sobre cada personagem retornado pela API
    characters.forEach(character => {
        
        // --- INÍCIO DA CRIAÇÃO DINÂMICA DO CARD (DOM MANIPULATION) ---

        // 1. Cria o elemento principal do Card
        const card = document.createElement('div'); // [cite: 34, 43]
        card.classList.add('character-card');

        // 2. Cria e configura a Imagem
        const image = document.createElement('img');
        image.src = character.image;
        image.alt = character.name;
        image.classList.add('character-image');

        // 3. Cria e configura o Nome
        const name = document.createElement('h2');
        name.textContent = character.name; // Requisito: Nome do Personagem [cite: 26]

        // 4. Cria e configura o Status/Descrição Adicional
        const info = document.createElement('p');
        // Usamos Status e Species como informações adicionais
        info.innerHTML = `
            <strong>Status:</strong> ${character.status} <br>
            <strong>Espécie:</strong> ${character.species}
        `;
        
        // 5. Anexa os elementos ao Card (appendChild OBRIGATÓRIO)
        card.appendChild(image); // [cite: 34, 43]
        card.appendChild(name);
        card.appendChild(info);

        // 6. Anexa o Card completo ao container principal no HTML
        container.appendChild(card); // [cite: 34, 43]
    });
}

// Inicia o processo quando o script é carregado
fetchCharacters();