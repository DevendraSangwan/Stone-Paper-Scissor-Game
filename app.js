let userScore=0;
let computerScore=0;

const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');

const userScore_span=document.querySelector('#user-score');
const computerScore_span=document.querySelector('#computer-score');




const genComputerChoice=(genComputerChoice)=>{
    const choices=['rock','paper','scissor'];

    const randomNumber=Math.floor(Math.random()*3);
    return choices[randomNumber];
}
const drawGame =()=>{
    console.log("It's a draw");
}


const playGame=(userchoice)=>{
    console.log("userchoice is=",userchoice);
    // const computerchoice= choices.getAttribute('')
    const computerchoice=genComputerChoice();
    console.log("computerchoice is=",computerchoice);

    if(userchoice===computerchoice){
       drawGame();
       msg.innerText="It's a Draw";
       msg.style.color="purple";
         msg.style.backgroundColor="yellow";
    } else{
        let userWin=true;

        if(userchoice==='rock' && computerchoice==='paper'){
            userWin=false;
        }
        if(userchoice==='paper' && computerchoice==='scissor'){
            userWin=false;
        }
        if(userchoice==='scissor' && computerchoice==='rock'){
            userWin=false;
        }
        if(userWin){
            // console.log("You Wins.");
            userScore++;
            console.log("userScore=",userScore);
            msg.innerText=" Yeah.....You Wins";
                msg.style.color="yellow";
                  msg.style.backgroundColor="green";
                  userScore_span.innerText=userScore;
        }else{
            // console.log(" You Lose,");
            computerScore++;
            console.log("computerScore=",computerScore);
            msg.innerText=" Oops..Computer Wins,Play Again";
                msg.style.color="white";
                msg.style.backgroundColor="red";
                computerScore_span.innerText=computerScore;
        }
    }

}

choices.forEach((choices)=>{
    // console.log(choices);
    choices.addEventListener('click',()=>{
        const userchoice=choices.getAttribute('id');
        // console.log("choices was clicked",userchoice);
        playGame(userchoice);
    });
});