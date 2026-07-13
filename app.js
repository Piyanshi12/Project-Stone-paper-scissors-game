let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#User-score");
const compScorePara=document.querySelector("#Comp-score");
const genCompChoice=() =>{
    const options=["scissors","paper","rock"];
    const ranIdx=Math.floor(Math.random()*3);
    return options[ranIdx];
      
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if (userWin){
        userScore++;
        userScorePara.innerText=userScore;
    console.log("You WIN");
    msg.innerText= `You WIN.  ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    }else{
         compScore++;
        compScorePara.innerText=compScore;
    console.log("You LOSE");
    msg.innerText=`You LOSE.  ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor="red";
    }
}
const drawGame=()=>{
    console.log("Game was draw!");
    msg.innerText="Game was Draw.Play again!";
    msg.style.backgroundColor="#031b03";
}
const playGame=(userChoice) =>{
console.log("user choice=",userChoice);
const compChoice=genCompChoice();
console.log("comp choice=",compChoice);
if (userChoice===compChoice){
 return drawGame();
}else{
    let userWin = true;
    if(userChoice==="rock"){
        userWin=compChoice=== "paper" ? false:true;
    }else if(userChoice==="paper"){
        userWin=compChoice==="scissors" ? false:true;
    }else {
        userWin=compChoice==="rock" ? false:true;
    }
   showWinner(userWin,userChoice,compChoice);
    
}
}
choices.forEach((choice) => {
    
    choice.addEventListener("click" ,() => {
        const userChoice=choice.getAttribute("Id");
        
        playGame(userChoice);
    });
});