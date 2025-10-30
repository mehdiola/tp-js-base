// index.js

import message, { PI, carre } from "./mathUtils.js";

// --- Import / Export de modules ---
message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

// Exercice 1
var x = 5;
let y = 10;
const z = 15;

try {
  x = 6;
  y = 12;
  z = 20; // Erreur :on a declare les variables comme constante donc on ne peut pas les reassigner
} catch (e) {
  console.error("Erreur sur la constante z :", e.message);
}

// Exercice 2
function testScope() {
  if (true) {
    var a = "var visible partout dans la fonction";
    let b = "let visible uniquement dans ce bloc";
  }
  console.log(a);
  try {
    console.log(b);
  } catch (e) {
    console.error("Erreur car b n'est pas accessible :", e.message);
  }
}
testScope();

// Exercice 3
function sayHello(name) {
  return `Bonjour ${name}`;
}
const sayHelloArrow = (name) => `Bonjour ${name}`;
console.log(sayHello("Ali"));
console.log(sayHelloArrow("Sara")); //Les deux fonctions font exactement la même chose

// Exercice 4
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};
person.sayHello();
person.sayHelloArrow(); // La fonction fléchée n'a pas son propre contexte 'this'

// Exercice 5
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log("Fruits :", fruits); // Affiche ["pomme", "banane", "orange"]

// Exercice 6
const nums = [1, 2, 3, 4, 5];
console.log("×2 :", nums.map(n => n * 2));
console.log("Pairs :", nums.filter(n => n % 2 === 0));
console.log("Somme :", nums.reduce((s, n) => s + n, 0));  

// Exercice 7
console.log("Premier > 3 :", nums.find(n => n > 3));
console.log("Y a-t-il un négatif ?", nums.some(n => n < 0));
console.log("Tous positifs ?", nums.every(n => n > 0)); 

// Exercice 8
const user = { id: 1, name: "Ali", city: "Rabat" };
const { name, city } = user;
console.log(`${name} habite à ${city}`);
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);

// Exercice 9
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});
p.then(result => console.log(result));

// Exercice 10
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Utilisateurs :", data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}
getUsers();

// Exercice 11
const nom = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${nom}, il est ${hour}h`);

// Exercice 12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("Somme :", sum(1, 2, 3, 4));

// Exercice 13
const settings = { theme: null };
console.log(settings.theme ?? "light");
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email);
console.log(user2.address?.city);

// Gestion des produits
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];
const aujourdHui = new Date();
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);
console.log("Produits valides :", valides);
console.log("Total :", total, "DH");
