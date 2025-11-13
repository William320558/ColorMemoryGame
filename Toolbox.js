export class Toolbox {







// Gets a random number 0 -> array.length, given array.
 getRandomIndex(array) {
   return Math.floor(
    Math.random() * array.length
   );
}


// Gets a random item from an array.
 getRandomItem() {
    let randomIndex = getRandomIndex(array);
    return array[randomIndex];
}



shuffleArray(array) {
    let shuffled = [];
    let howMantTimesToPush = array.length;
    shuffled.push(array[0]);
    for(let i = 0; i < howMantTimesToPush; i++){
        let randomIndex = this.getRandomIndex(array);
        let removed = array.splice(randomIndex, 1) // start postion, length
        
        shuffled.push(removed[0]);
    }


    return shuffled;
}



}