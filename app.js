let playerScore = 0;
let computerScore = 0;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resultEl = document.getElementById("result");

const choices = document.querySelectorAll(".choices img");

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const playerChoice = choice.id;
        const computerChoice = getComputerChoice();
        playRound(playerChoice, computerChoice);
    });
});

function getComputerChoice() {
    const options = ["stone", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

function playRound(player, computer) {
    if (player === computer) {
        resultEl.textContent = `It's a draw! You both chose ${player}`;
    } 
    else if (
        (player === "stone" && computer === "scissors") ||
        (player === "paper" && computer === "stone") ||
        (player === "scissors" && computer === "paper")
    ) {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        resultEl.textContent = `You win! ${player} beats ${computer}`;
    } 
    else {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        resultEl.textContent = `You lose! ${computer} beats ${player}`;
    }
}

document.getElementById("reset").addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    resultEl.textContent = "";
});

document.getElementById("new-game").addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    resultEl.textContent = "New game started! Make your move.";
});
