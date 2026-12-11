"use strict";

let stickers = [
    "Lew","Panda","Delfin","Orzeł","Tygrys","Żółw","Koala","Flaming","Wilk"
];

let adjective = [
    " Bystrzak", " Złotko"," Cudak"," Gigant"," Maluch"," Cykacz"," Kolos"," Śpioch"," Tytan"
];

let emoji = [
  "🦁", "🐼", "🐬",
  "🦅", "🐅", "🐢",
  "🐨", "🦩", "🐺"
];

function drawRank(){
    let roll = Math.random();
    if (roll < 0.01) return "Mityczny"
    if (roll < 0.05) return "Legendarny";
    if (roll < 0.25) return "Epicki";
    if (roll < 0.50) return "Rzadka";
    return "Zwykła";
};

function drawSticker(){
    let index = Math.floor(Math.random() * stickers.length);
    let index2 = Math.floor(Math.random() * adjective.length);
    let name = stickers[index] +""+ adjective[index2] +""+ emoji [index];
    return name;
};

let counter = 0;
let table = document.getElementById("album");

function addToAlbum (){
    let sticker = drawSticker();
    let rank = drawRank();
    counter = counter+ 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
};

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);