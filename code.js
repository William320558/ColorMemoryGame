import { Toolbox } from "./Toolbox.js";

    x = 50;
    y = 50;
    width = 50;
    height = 50;
    canvas;
    pencil;


    function gameLoop() {

    

constructor(canvas, pencil); {
        this.canvas = canvas;
        this.pencil = pencil;
    }

    draw(); {
          //top pipe
          this.pencil.fillStyle = 'black'; 
          this.pencil.fillRect(
              this.x, 
              this.y, 
              this.width, 
              this.height
        ); 
      };


    }

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d");
let toolbox = new Toolbox();

let myLetters = ["a", "b", "c"];

console.log(Toolbox)

let counts = [0,0,0];
for(let i = 0; i < 100; i ++){
    let randomIndex = this.getRandomIndex(myLetters);
    counts[randomIndex] += 1;
console.log(Toolbox.getRandomItem(myLetters));
}


let shuffled = toolbox.shuffleArray(myLetters)
console.log(shuffled)

