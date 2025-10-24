// REPL - read, eval, print loop
console.log("Hello world");

// Variabili
// 1. Dichiarazione
// let x;

// 2. Assegnamento del valore alla varibaile
// x = 5;

// 3. Inizializzazione: se dichiariamo una variabile e le assegnamo subito il valore

// camelCase
// let etaUtente = 24;
//
// console.log(etaUtente);
//
// // La variabile let può essere riassegnata
// etaUtente = 25;
//
// console.log(etaUtente);
//
// // Const è la variabile che non può essere riassegnata
// const userName = "Pippo";
//
// // userName = "Pluto"; ---> non si può fare. Errore!
// // Hoisting - la possibilità di usare una variabile prima della sua creazione
// console.log(x + 6);
//
// var x = 7;

// TIPI DI DATI PRIMITIVI: string, number, boolean
// Il tipo di dato definisce linsieme delle operazioni che si possono eseguire su questo dato

// 1. string
// const user = "Pippo";
// const profession = "Web Dev";
// const frase = "Che bello l'albero!";
//
// // concatenazione
// // const result = user + " è di professione " + profession;
// // console.log(result);
//
// // Template literal - backtick
// const result = `Ciao ${user}`;
// console.log(result);
//
// // Quanti caratteri ha la stringa
// console.log(result.length);
// console.log(result.charAt(0));
// console.log(result.slice(2, 7));
// console.log(result.toUpperCase());

// 2. Number
// const x = 12;
// const y = 2;
//
// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(x % y); // resto della divisione
//
// const result = (x + y) * 3;
// console.log(result);

// // Un esempio di iterazione con utente
// const username = prompt("Come ti chiami?");
// console.log(username);
// const saluto = "Ciao " + username;
// console.log(saluto);

// Trasformazione tra numeri e stringhe
// const numero1 = 7;
// console.log(numero1.toString());
//
// const numero2 = "7.5";
// console.log(parseFloat(numero2));
//
// const result = numero1 + parseFloat(numero2);
// console.log(result);

// JS è loosely typed: non si deve specificare il tipo di dato e il tipo di dato può essere cambiato.
// let myVar = "Ciao";
// myVar = 5;
//

// Boolean

// const myBool1 = true;
// const myBool2 = false;
//
// console.log(myBool1, myBool2);
//
// // Operazioni logiche
// // const result = myBool1 && myBool2; // AND
// // const result = myBool1 || myBool2; // OR
// const result = !myBool1; // NOT
//
// console.log(result);

// ESERCIZIO 1
/*
Sistema di calcolo del risparmio annuo dell'utente.
    Un sistema dell'investimento, nella quale l'utente investe 5% del suo stipendio mensile.
    Alla fine dell'anno viene garantito il rendimento del 10%. 
    Chiedi all'utente qual'è il suo stipendio e in base alla sua risposta calcola somma totale investita nell'arco dell'anno e la somma di interessi totali.

    es: utente inserisce 1000 euro al mese 
        Quindi investimento sarà pari a 600 euro
        Interessi: 60 euro
*/

// Dati a disposizione
const percDaInvestire = 5;
const percRendimento = 10;

// Dati da raccogliere
const stipendioMensileStr = prompt("Quanto guadagni al mese?");
const stipendioMensile = parseFloat(stipendioMensileStr);
console.log(stipendioMensile);

// Esecuzione logica
/**
 * 1. Calcolare 5% dello stipendio mensile
 * 2. Calcolare l'invesimento annuale (* 12 mesi)
 * 3. Calcolare l'interesse annuo
 */
const investimentoMensile = (stipendioMensile / 100) * percDaInvestire;
// console.log(investimentoMensile);
const investimentoAnnuale = investimentoMensile * 12;
// console.log(investimentoAnnuale);

const interesseAnnuo = (investimentoAnnuale / 100) * percRendimento;
// console.log(interessoAnnuo);

// Stampa del risultato
// Stampare la frase finale del calcolo
// const message =
//   "Il tuo rendimento totale annuo è pari a " + interesseAnnuo + "€";
const message = `Il tuo rendimento annuo con lo stipendio mensile di ${stipendioMensile}€ è pari a ${interesseAnnuo} €`;
console.log(message);
