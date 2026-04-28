let livros = [];

const livroRepository = {
    listar: () => livros,

    salvar: (livro) => {
        livros.push(livro); 
        return livro;
    },

    remover: (nome, autor) => {
        livros = livros.filter(l => 
            l.nome.toLowerCase() !== nome.toLowerCase() || 
            l.autor.toLowerCase() !== autor.toLowerCase()
        );
    }
};