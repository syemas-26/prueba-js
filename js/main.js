//Ejercicio 1
//Declara una función que acepte una palabra como parámetro y la devuelva con todos sus caracteres en mayúsculas y separados por espacios. 
//Ejemplo: Para "Ana" devolverá "A N A".

const nombree = ["ana"];

function lengthName(nombree) {
return nombree.toUpperCase().split("").join(" ");
}

console.log(lengthName("ana"));

//Ejercicio 2
//Declara una función que acepte un nombre como parámetro y devuelva el número de palabras que tiene el nombre. 
//Ejemplo: Para "Antonio Alberto Jesús" devolverá 3.

function countNameParts(fullName) {
const parts = fullName.split(/\s+/);
return parts.length;
}

console.log(countNameParts("San Antonio Jose"));


//Ejercicio 3:
//Diseña un algoritmo que cuente las veces que aparece una determinada letra en una frase.
//Entregad vuestra solución por campus virtual. 
// Si os da tiempo, pensad varias maneras de resolverlo y enviad vuestras soluciones. 
// Podéis enviar una primera solución y luego añadir otras en comentarios.

function countWord(paragraph, word) {
const regexpp = new RegExp(`\\b${word}\\b`, 'gi'); 
const matches = paragraph.match(regexpp);
return matches ? matches.length : 0;
}

const text = "The computer is one of the greatest inventions of modern science. It is an electronic machine";
console.log(countWord(text, "is")); 
