import { Toolbox } from "./Toolbox.js";

export class MemoryButton {

    //Postion
    x = 50;
    y = 50;
    color;
    //Dimentions
    width = 100;
    height = 100;
    //from code.js
    canvas;
    pencil;
    //State
    isFaceUp = false; 

    toolbox = new Toolbox();

    constructor(canvas, pencil, x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.pencil = pencil;
        this.canvas = canvas;
        canvas.addEventListener("click", (e) => this.onClick(e));
    }

    draw() {
        
        if(this.isFaceUp) {
            this.pencil.fillStyle = this.color; // Set the fill color
    
            this.pencil.fillRect(this.x, this.y, this.width, this.height ); // Draw a filled rectangle at (50, 50) with width 100 and height 75
        } else { //draw face down
            this.pencil.strokeStyle = "black"; // Set the outline color to red
            this.pencil.lineWidth = 2;       // Set the outline width to 2 pixels
            this.pencil.strokeRect(this.x - 25, this.y, this.width, this.height + 50); // Draws an outlined rectangle at (50,50) with width 100 and height 75
            this.pencil.strokeRect(this.x - 25, this.y, this.width, this.height + 50)


            this.pencil.strokeStyle = "black"; 
            this.pencil.lineWidth = 2;       
            this.pencil.strokeRect(this.x + 250, this.y , this.width , this.height + 50); 
            this.pencil.strokeRect(this.x + 250, this.y + 250, this.width, this.height + 50 )


            this.pencil.strokeStyle = "black"; 
            this.pencil.lineWidth = 2;       
            this.pencil.strokeRect(this.x - 25, this.y , this.width , this.height + 50); 
            this.pencil.strokeRect(this.x - 25, this.y + 250, this.width, this.height + 50 )
            

        }
    }
    
    onClick(event) {
        let clickX = event.offsetX;
        let clickY = event.offsetY;

        let isClickInButton = this.toolbox.isWithinRect(
            clickX, clickY, this.x, this.y, this.width, this.height
        );

        if(isClickInButton) {
            this.isFaceUp = !this.isFaceUp;
        }
    }

    
    
    



}