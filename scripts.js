/*

JavaScript NÃO é JAVA
Variáveis - (QUALQUER LINGUAGEM DE PROGRAMAÇÃO)
    São um pedacinho da memoria do computador que você
       separa para guardar O QUE VOCÊ QUISER

let numero = '9048907803'
let nome = 'Jose'
let sobrenome = 'antonio'
let idade = '18'
let email = 'joseantoniorodriguesr73@gmail.com'

(toda vez quando for escrever uma variavel eu escrevo let)

function digaOla(){
    console.log("Olá")
}

console.log(numero)
console.log(nome)
console.log(sobrenome)
console.log(idade)
console.log(email)

Função - é um pedacinho de código que...
    Só executa quando é chamado.

       console.log() - ferramenta do JS que,
       tudo que eu colocar ali dentro, ele
       mostra na tela

   - Algoritmo (Receita de um BOLO)
   [x] Descobrir quando o usuario clicou no botão
   [x] Quem é a imagem que eu vou trocar
   [x] Trocar a imagem pricipal 
   [x] Colocar a imagem desejada
   [x] Trocar a cor de fundo

   document = HTML 
   query.Selector = selecionar o que eu quiser no HTML

*/

let imagem = document.querySelector(".copaostarbucks")
let fundo = document.querySelector(".circulo")

function trocaImagem(endereco){
    imagem.src = endereco
}

function trocaFundo(cor){
    fundo.style.background = cor
}
