let computerScore = 0;
let humanScore = 0;

function getComputerChoice(){
    const randomNum = Math.random();
    if (randomNum < 0.33){
        return "rock";
    }
    else if (randomNum < 0.66){
        return "paper";
    }
    else {
        return "scissors";
    }
}

function getHumanChoice(){
    const choice = prompt("Enter your move: ");
    return choice;
}