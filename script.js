const colorsPlayer = ["red", "blue", "yellow", "green"];
const colorsAI = ["white", "black"];
let colorguess = ["","","",""];
let cPlayer = ["","","",""];
let cAI = ["","","",""];
let intentos = 1;
const intent = 7;
const player = document.getElementById("player");
const AI = document.getElementById("AI");
let gameover = false;

const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const color3 = document.getElementById("color3");
const color4 = document.getElementById("color4");

function randomColor() {
    const colors = colorguess.map(() => colorsPlayer[Math.floor(Math.random() * colorsPlayer.length)]);
    colorguess = [...colors];
}
randomColor();
// console.log(colorguess);

function getColors(){
    cPlayer[0] = color1.value;
    cPlayer[1] = color2.value;
    cPlayer[2] = color3.value;
    cPlayer[3] = color4.value;
}

function insertColorsAI(){
  AI.rows[intentos-1].cells[0].style.backgroundColor = colorguess[0] == cPlayer[0] ? colorsAI[1] : colorsAI[0];
  AI.rows[intentos-1].cells[1].style.backgroundColor = colorguess[1] == cPlayer[1] ? colorsAI[1] : colorsAI[0];
  AI.rows[intentos-1].cells[2].style.backgroundColor = colorguess[2] == cPlayer[2] ? colorsAI[1] : colorsAI[0];
  AI.rows[intentos-1].cells[3].style.backgroundColor = colorguess[3] == cPlayer[3] ? colorsAI[1] : colorsAI[0];

}

function insertColorsPlayer(){
    player.rows[intentos-1].cells[0].style.backgroundColor = cPlayer[0];
    player.rows[intentos-1].cells[1].style.backgroundColor = cPlayer[1];
    player.rows[intentos-1].cells[2].style.backgroundColor = cPlayer[2];
    player.rows[intentos-1].cells[3].style.backgroundColor = cPlayer[3];
}

function verificarVictoria(){
    if(cPlayer[0] == colorguess[0] && cPlayer[1] == colorguess[1] && cPlayer[2] == colorguess[2] && cPlayer[3] == colorguess[3]){
        alert("Ganaste");
        gameover = true;
    }
}

function verificarLimite(){
    if(intentos < intent){
        intentos++;
    }else{
        alert("Perdiste");
        gameover = true;
    }
}

document.addEventListener("keydown", (e) => {
    if(e.key=="Enter" && !gameover){
            getColors();
            insertColorsPlayer();
            insertColorsAI();
            verificarVictoria();
            verificarLimite();
    }
})