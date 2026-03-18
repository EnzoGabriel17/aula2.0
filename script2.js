var boolean = true;
console.log(`À variável ${boolean} tem tipo ${typeof(boolean)}`);

var boolean = 'true';
console.log(`À variável ${boolean} tem tipo ${typeof(boolean)}`);

// usando var global 
var nome = 'Enzo Gp';
var nome = 'Enzo Pereira';

// usando var local
function nomeDaFuncao() {
    var idade = 19;
    console.log(idade);
};

console.log(nome);
nomeDaFuncao();

const constante = 'constante';
console.log(constante);

 // comparacao
 var comparacao = '0' == 0;
console.log(comparacao);


// comparacao identica
var comparacaoIdentica = '0' === 0;
console.log(comparacaoIdentica);

// operadores aritiméticos
var mult = 2 * 5;
console.log(mult);

// operadores relacionais 

//maior ou igual
var maiotOuIgual = 5 >= 2;
console.log(maiotOuIgual);

//operadores lógicos
// & - todos os valores devem ser true 
var e = true && true;
console.log(e)

// || - somente um valor deve der true 
// ! - inverte os valores 
var inverte = !true;
console.log(inverte);
// <> - diferente 
