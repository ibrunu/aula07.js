//foreach >> Executa uma função para cada elemento do array, ideal para iterações simples.//
const numeross = [10, -5, 0, 23, -8, 7, -1, 0, 2, 5];

numeros.forEach(function(numero) {

  if (numero > 0) {

    console.log(`${numero} é  **positivo**.`);

  } else if (numero < 0) {

    console.log(`${numero} é  **negativo**.`);

  } else {

    console.log(`${numero} é **zero**.`);
  }

});
//////////////////////////////////////////////////////
//map >>> Cria um novo array com os resultados da aplicação de uma função a cada elemento do array original.//
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const squares =  numbers.map((number) =>{
    return number * number;
});
console.log(squares);
//////////////////////////////////////////////////////
const numerosss = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30 ];

const quadrados = numeros.map(function(numero) {
  return numero * numero;
});
console.log("Array original:", numerosss);
console.log("Array com os quadrados", quadrados);
/////////////////////////////////////////////////////

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const numerosImpares = numeros.filter(function(numero) {
  return numero % 2 === 1;
});
console.log("Números Impares:", numerosImpares);
///////////////////////////////////////////////////////
const numerosssss = [10, 20, 30, 40, 50];
 
const somaTotal = numerosssss.reduce((acumulador, valorAtual) => {
  return acumulador + valorAtual;
}, 0); 

console.log("A soma total é:", somaTotal);
///////////////////////////////////////////////////////
///Some - verifica se pelo menos um elemento no array satisfaz a condição fornecida por uma função.
const nnumeros = [5, 12, -3, 8, 0, 4, 2, -2, -1];

const temNumeroNegativo = numeros.some((numero) => numero < 0);

if (temNumeroNegativo) {
  console.log("O array tem pelo menos um negativo.");
} else {
  console.log("O array não tem negativos.");
}
///////////////////////////////////////////////////////////////
//find - retorna o primeiro elemento no array que satisfaz a condição fornecida por uma função.
const numeeros = [2, 4, 6, 8, 11, 14];
const primeiroImpar = numeros.find((numero) => numero % 2 !== 0);

     if (primeiroImpar !== undefined) {
     console.log("O primeiro ímpar encontrado é:", primeiroImpar);
    } else {
    console.log("Não há mpares.");
    }

