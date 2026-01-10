let computerScore = 0;
let humanScore = 0;
let round = 1;

let buttons = document.querySelectorAll("button");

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
    console.log("Round", round)
    humanChoice = humanChoice.toLowerCase();
    console.log("You chose", humanChoice);
    console.log("Computer chose", computerChoice);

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
    round++;
}

function displayEndResult(){
    if (round <= 5){
        return;
    }

    if (humanScore > computerScore){
        console.log("You won against the computer!");
    }
    else if (humanScore < computerScore){
        console.log("You lost against the computer!");
    } 
    else {
        console.log("It's a draw with the computer!");
    }
    console.log(`Final Score: ${humanScore} - ${computerScore}`)
}
