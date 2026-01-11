//Scrivi un programma che dato un numero, let num = 2, stampi la rispettiva tabellina corrispondente.

let num = 2;

console.log(`TABELLINA DEL ${num}`);

for(let i=0; i<=10; i++){
    let result = num * i;
    console.log(`${num} x ${i} = ${result}`);
}