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


function playGame(){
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
    let computerScore = 0;
    let humanScore = 0;

    // Play 5 rounds
    for (let round = 0; round < 5; round++){
        console.log("Round", round)
        playRound(getHumanChoice(), getComputerChoice());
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
