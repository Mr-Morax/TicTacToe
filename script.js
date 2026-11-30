// removing fontawsome fuckup
let crosses = document.getElementsByClassName('cross');

// In JS, you can't style the whole collection at once
for (let i = 0; i < crosses.length; i++) {
    crosses[i].style.display = "none";
}

let circles = document.getElementsByClassName('circle');
for (let i = 0; i < circles.length; i++) {
    circles[i].style.display = "none";
}




// function to display elements
let turn = "X";
let intx = 1, into = 1;
let c = 0;

function display(element) {
    // Finds icons ONLY inside the box you clicked
    const x = element.querySelector('.cross');
    const o = element.querySelector('.circle');

    // Prevent overwriting a box
    if (x.style.display === "block" || o.style.display === "block") return;

    if (turn === "X") {
        x.style.display = "block";
        turn = "O";
    } else {
        o.style.display = "block";
        turn = "X";
    }
    // console.log("hello");  test statement 
}




// game working mechanism 
let boxes = document.getElementsByClassName('box');
let value = new Map();
value.set(boxes[0], 3);
value.set(boxes[1], 5);
value.set(boxes[2], 7);
value.set(boxes[3], 11);
value.set(boxes[4], 13);
value.set(boxes[5], 17);
value.set(boxes[6], 19);
value.set(boxes[7], 23);
value.set(boxes[8], 29);


// Winner display mechanism 
function handleWin(winner) {
    const overlay = document.getElementById("winner-overlay");
    const winnerText = document.getElementById("winner-name");
    const mainHeading = overlay.querySelector(".winner-content");
    if(winner == 'O')
    {
        mainHeading.style.boxShadow = "0 0 50px rgba(43, 40, 254, 0.3";
    }
    
    winnerText.innerText = "PLAYER " + winner + " WINS!";
    overlay.style.display = "flex"; // Shows the animation screen
}

// Function Draw display
function handleDraw(){
    const overlay = document.getElementById("winner-overlay");
    const winnerText = document.getElementById("winner-name");
    const mainHeading = overlay.querySelector("h1");
    const boxheading = overlay.querySelector(".winner-content");
    boxheading.style.boxShadow="0 0 50px rgba(49, 49, 49, 0.3"
    mainHeading.innerText= "GAME DRAW!!!";
    winnerText.innerText="IT'S A TIE!";
    overlay.style.display = "flex"; // show the animation screen
    
}


// reset the game function
function resetGame() {
    document.getElementById("winner-overlay").style.display = "none";

    // clear board 
    for (let i = 0; i < circles.length; i++) {
        circles[i].style.display = "none";
    }

    for (let i = 0; i < crosses.length; i++) {
        crosses[i].style.display = "none";
    }

    // reset prime numbers
    intx = 1;
    into = 1;
    c=0;
    turn ="X";
}


//update Score card 
function updateScore(winner){
    //declare variables
    const scoreX= document.getElementById("score-x");
    const scoreO= document.getElementById("score-o");
    let sx = parseInt(scoreX.innerText);
    let sO = parseInt(scoreO.innerText);
    if(winner=='X')
    {
        sx++;
    }
    
    if(winner=='O')
    {
        sO++;
    }
    scoreX.innerText=sx;
    scoreO.innerText=sO;

}


// function to find winner 
function findWinner(element) {
    const x = element.querySelector('.cross');
    const o = element.querySelector('.circle');
    if (x.style.display == "block") {
        intx = intx * value.get(element);
        c++;
    }
    if (o.style.display == "block") {
        into = into * value.get(element);
        c++;
    }
    if (intx % 105 == 0 || intx % 627 == 0 || intx % 2431 == 0 || intx % 12673 == 0 || intx % 1495 == 0 || intx % 3451 == 0 || intx % 1131 == 0 || intx % 1729 == 0) {
        handleWin("X");
        updateScore("X");
        return;
    }
    if (into % 105 == 0 || into % 627 == 0 || into % 2431 == 0 || into % 12673 == 0 || into % 1495 == 0 || into % 3451 == 0 || into % 1131 == 0 || into % 1729 == 0) {
        handleWin("O");
        updateScore("O");
        return;
    }
    if (c==9)
    {
        console.log("DRAW");
        handleDraw();
        return;
    }

}


