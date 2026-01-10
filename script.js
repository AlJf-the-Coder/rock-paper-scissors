let computerScore = 0;
let humanScore = 0;
let round = 1;

let buttons = document.querySelectorAll("button");
let result = document.querySelector("#result");

for (const btn of buttons){
    btn.addEventListener('click', function(){
        if (round > 5) return;
        let humanChoice = btn.id;
        playRound(humanChoice, getComputerChoice());
        displayEndResult();
    })
}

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

function playRound(humanChoice, computerChoice){
    result.innerText += `Round ${round}\n`
    humanChoice = humanChoice.toLowerCase();
    result.innerText += `You chose ${humanChoice}\n`;
    result.innerText += `Computer chose ${computerChoice}\n`;

    // User wins
    if ((humanChoice == "rock" && computerChoice == "scissors")
    || (humanChoice == "scissors" && computerChoice == "paper")
    || (humanChoice == "paper" && computerChoice == "rock")){
        result.innerText += "You win!\n";
        humanScore++;
    }
    // Computer wins
    else if ((humanChoice == "rock" && computerChoice == "paper")
    || (humanChoice == "scissors" && computerChoice == "rock")
    || (humanChoice == "paper" && computerChoice == "scissors")){
        result.innerText += "You lose!\n";
        computerScore++;
    }
    else {
        result.innerText += "It's a draw!\n";
    }
    result.innerText += "\n";
    round++;
}

function displayEndResult(){
    if (round <= 5){
        return;
    }

    if (humanScore > computerScore){
        result.innerText += "You won against the computer!\n";
    }
    else if (humanScore < computerScore){
        result.innerText += "You lost against the computer!\n";
    } 
    else {
        result.innerText += "It's a draw with the computer!\n";
    }
    result.innerText += `Final Score: ${humanScore} - ${computerScore}`;
}
