import { Toolbox } from "./Toolbox.js";


let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d");
let toolbox = new Toolbox();

// let myLetters = ["a", "b", "c"];

// console.log(Toolbox)

// // let counts = [0,0,0];
// for(let i = 0; i < 100; i ++){
// //     let randomIndex = getRandomIndex(myLetters)
// //     counts[randomIndex] += 1;
// console.log(Toolbox.getRandomItem(myLetters));
// }


let shuffled = toolbox.shuffleArray(myLetters)
console.log(shuffled)

