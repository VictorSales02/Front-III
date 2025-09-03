var String =  nome_biblioteca
var int = quantidade_livros
var aberta_fechada = true;
var Livros = ["Persuasão", "Pequeno Príncipe", "Emma", "Senhor dos Anéis", "Jardim dos Amassos"];

var quantidade_livros = Livros.length;
var nome_biblioteca = "Biblioteca Farol";

if (aberta_fechada = true){
    console.log("Estamos Abertos");
}else{
    console.log("Estamos Fechados");
}

function informacaoBiblioteca(){
if (aberta_fechada == true){
    console.log("Biblioteca ", nome_biblioteca, ", temos ",quantidade_livros," livros, ", "estamos abertos." );
} else{
    console.log("Biblioteca ", nome_biblioteca, ", temos ",quantidade_livros, "estamos fechados." );
}
}



function BuscarLivro(titulo){
    for (livro in Livros){
        if (titulo == livro){
            console.log("Livro Encontrado");
        }else{
            console.log("Livro Não Encontrado");
        }
    }
}




function ExibirLivros(){
    let contador = 0;
    for (livro in Livros){
    contador ++;
    console.log(contador,"->", livro);
}}




var bibliotecario = {

nome: "Leandro Melo",

idade: 26,

cargo: "todos"

}

function ExibirBibliotecario(){
    console.log(bibliotecario);
}

informacaoBiblioteca();
BuscarLivro("Senhor dos Anéis");
ExibirLivros();
ExibirBibliotecario();