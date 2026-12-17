let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let highestScore = document.querySelector("h3");

let h2 = document.querySelector("h2");
let btns = ["red","yellow","green","purple"];
let score =0 ;
let maxScore = 0;

let button = document.querySelector("button");
button.addEventListener("click" ,function (){
    if(started == false){
    console.log("game has been started");
    started=true; 
    levelup();
}
});
function btnFlash(btn){
  btn.classList.add("flash");
  setTimeout(function (){
    btn.classList.remove("flash");
  },250);

}
function userflash(btn){
    btn.classList.add("user-flash");
    setTimeout(function (){
        btn.classList.remove("user-flash")
    }, 250);

}
function levelup (){
    highestScore.innerText = `Highest Score: ${maxScore}`;
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randomIdx = Math.floor(Math.random()*4);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log("gameseq : ", gameSeq);
    btnFlash(randomBtn);
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
    if(userSeq.length === gameSeq.length){
        score+=level;
        maxScore=Math.max(score,maxScore);
       setTimeout(levelup, 250);
    }
    }else{
      h2.innerHTML = `Game Over! Your score: <b>${score}</b>.<br>Press start to restart.`;
      document.body.classList.add("gameover");
      setTimeout(function (){
        document.body.classList.remove("gameover");
      }, 250);
    reset(); 
}
}

function btnpress(){
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    console.log(`userSeq: ${userSeq}`);
    checkAns(userSeq.length - 1);
    
}
let allbtns = document.querySelectorAll(".btn");
for( let btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  score = 0;
}