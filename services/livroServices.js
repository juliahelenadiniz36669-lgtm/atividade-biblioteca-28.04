const livroServices = {
    listar: () => {
        return livroRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.nome) {
            alert("Nome é obrigatório");
            return;
        }

        return livroRepository.salvar(livro);
    },

    remover: (nome, autor) => {
        if (!nome || !autor) {
            alert("Nome e Autor são necessários para remover um livro");
            return;
        }
        
        return livroRepository.remover(nome, autor);
    }
};