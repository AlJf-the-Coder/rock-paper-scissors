let buttons = document.querySelectorAll("button");

for (const btn of buttons){
    btn.addEventListener('click', function(){
        let humanChoice = btn.id;
        playRound(humanChoice, getComputerChoice());
        displayResult();
    })
}
let computerScore = 0;
let humanScore = 0;
let round = 1;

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
}

function displayResult(){
    console.log("Round", round)

    if (round < 5){
        round++;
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
