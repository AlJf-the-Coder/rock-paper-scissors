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

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    console.log("You chose ", humanChoice);
    console.log("Computer chose ", computerChoice);

    // User wins
    if ((humanChoice == "rock" && computerChoice == "scissors")
     || (humanChoice == "scissors" && computerChoice == "paper")
     || (humanChoice == "paper" && computerChoice == "rock")){
        console.log("You win!");
        humanScore++;
    }
    // Computer wins
    else if ((humanChoice == "rock" && computerChoice == "paper")
     || (humanChoice == "scissors" && computerChoice == "rock")
     || (humanChoice == "paper" && computerChoice == "scissors")){
        console.log("You lose!");
        computerScore++;
    }
    else {
        console.log("It's a draw!");
    }
}