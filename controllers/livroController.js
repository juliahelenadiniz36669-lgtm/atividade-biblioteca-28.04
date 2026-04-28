const livroController = {
    listarLivros: () => {
        const livros = livroServices.listar();
        const lista = document.getElementById("listaLivros");

        lista.innerHTML = "";

        livros.forEach(livro => {
            const item = document.createElement("li");
            item.textContent = `${livro.nome} - ${livro.autor}`;
            lista.appendChild(item);
        });
    },

    adicionarLivro: () => {
        const nome = prompt("Nome do livro:");
        const autor = prompt("Autor:");

        if (nome && autor) {
            livroServices.adicionar({ nome, autor });
        }
    },

    removerLivro: () => {
        const nome = prompt("Nome do livro para remover:");
        const autor = prompt("Autor do livro para remover:");
      
        livroServices.remover(nome, autor);
        
        livroController.listarLivros();
    }
};