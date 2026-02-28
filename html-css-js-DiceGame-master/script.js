let randomNumberGen1 = Math.floor(Math.random()*6) + 1;

let randomNumberGen2 = Math.floor(Math.random()*6) + 1;

let randomDiceImg = "Images/Dice" + randomNumberGen1 + ".png";

let randomDiceImgSrc = document.querySelectorAll("img")[0];

randomDiceImgSrc.setAttribute("src", randomDiceImg);

let randomDiceImg2 = "Images/Dice" + randomNumberGen2 + ".png";

let randomDiceImgSrc2 = document.querySelectorAll("img")[1];

randomDiceImgSrc2.setAttribute("src", randomDiceImg2);

 let playerHead = document.querySelector(".container h1");

 function showStatus(){
    if(randomNumberGen1 > randomNumberGen2){
        playerHead.innerHTML = "Player1 wins!";
    }else if(randomNumberGen2 > randomNumberGen1){
        playerHead.innerHTML = "Player 2 wins!";
    }else{
        playerHead.innerHTML= "Draw!";
    }
 }
showStatus();
