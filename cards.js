// export class cards {

//     x = 300;
//     y = 100;
//     height; 
//     width = 100;
//     canvas;
//     pencil;
//     gap = 150;

//     topCardTopLeft;
//     topCardBottomRight;
//     bottomCardTopLeft;
//     bottomCardBottomRight;

//     constructor(canvas, pencil) {
//         this.pencil = pencil;
//         this.canvas = canvas;

//         this.height = canvas.height;
//     }



// draw() {

//         this.topCardTopLeft = { 
//             x : this.x,
//             y : this.y - this.height
//         }

//         this.topCardBottomRight = { 
//             x : this.x + this.width,
//             y : this.y - this.height + this.height
//         }

//         this.bottomCardTopLeft = {
//             x : this.x,
//             y : this.y + this.gap
//         }

//         this.bottomCardBottomRight = {
//             x : this.x + this.width,
//             y : this.y + this.gap + this.height
//         }


//         //top card
//         this.pencil.fillStyle = 'green'; 
//         this.pencil.fillRect(
//             this.x, 
//             this.y - this.height, 
//             this.width, 
//             this.height
//         ); 

//         //bottom card
//         this.pencil.fillStyle = 'orange'; 
//         this.pencil.fillRect(
//             this.x, 
//             this.y + this.gap, 
//             this.width, 
//             this.height
//         ); 
//     }

// }