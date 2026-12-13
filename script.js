const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    function getBoard() {
        return board;
    }

    function placeMark(index, mark) {
        if (board[index] === "") {
            board[index] = mark;
        }
    }

    function resetBoard() {
        board = ["", "", "", "", "", "", "", "", ""];
    }

    return {
        getBoard,
        placeMark,
        resetBoard
    };
})();

function createPlayer(name, mark) {
    return {
        name,
        mark
    };
}

const player1 = createPlayer("Player 1", "X");
const player2 = createPlayer("Player 2", "O");

const GameController = (() => {
    const players = [player1, player2];

    let currentPlayerIndex = 0;
    let gameOver = false;
    let winner = null;

    function getCurrentPlayer() {
        return players[currentPlayerIndex];
    }

    function switchPlayer() {
        currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    }

    function checkWinner() {
        const board = Gameboard.getBoard();

        const winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        return winningCombinations.some(combination => {
            const [a, b, c] = combination;

            return (
                board[a] !== "" &&
                board[a] === board[b] &&
                board[b] === board[c]
            );
        });
    }

    function checkTie() {
        return Gameboard.getBoard().every(cell => cell !== "");
    }

    function playRound(index) {
        if (gameOver || Gameboard.getBoard()[index] !== "") {
            return;
        }

        const currentPlayer = getCurrentPlayer();

        Gameboard.placeMark(index, currentPlayer.mark);

        if (checkWinner()) {
            gameOver = true;
            winner = currentPlayer;
        } else if (checkTie()) {
            gameOver = true;
        } else {
            switchPlayer();
        }
    }

    function resetGame() {
        Gameboard.resetBoard();
        currentPlayerIndex = 0;
        gameOver = false;
        winner = null;
    }

    function getGameStatus() {
        return {
            currentPlayer: getCurrentPlayer(),
            gameOver,
            winner,
            isTie: gameOver && winner === null
        };
    }

    return {
        playRound,
        getCurrentPlayer,
        getGameStatus,
        resetGame
    };
})();

const DisplayController = (() => {
    const gameboardElement = document.querySelector("#gameboard");
    const gameStatus = document.querySelector("#game-status");
    const resultMessage = document.querySelector("#result-message");

    function renderBoard() {
        const board = Gameboard.getBoard();

        gameboardElement.innerHTML = "";

        board.forEach((mark, index) => {
            const cell = document.createElement("button");

            cell.classList.add("cell");
            cell.dataset.index = index;
            cell.textContent = mark;

            gameboardElement.appendChild(cell);
        });
    }

    function renderStatus() {
        const status = GameController.getGameStatus();

        if (status.winner) {
            gameStatus.textContent = "Game Over!";
            resultMessage.textContent =
                `${status.winner.name} wins!`;
        } else if (status.isTie) {
            gameStatus.textContent = "Game Over!";
            resultMessage.textContent = "It's a tie!";
        } else {
            gameStatus.textContent =
                `${status.currentPlayer.name}'s turn (${status.currentPlayer.mark})`;

            resultMessage.textContent = "";
        }
    }

    function renderGame() {
        renderBoard();
        renderStatus();
    }

    return {
        renderGame
    };
})();

const gameboardElement = document.querySelector("#gameboard");

gameboardElement.addEventListener("click", (event) => {
    if (!event.target.classList.contains("cell")) {
        return;
    }

    const index = Number(event.target.dataset.index);

    GameController.playRound(index);

    DisplayController.renderGame();
});

const playerOneInput = document.querySelector("#player-one");
const playerTwoInput = document.querySelector("#player-two");

const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");

startButton.addEventListener("click", () => {
    const name1 = playerOneInput.value.trim() || "Player 1";
    const name2 = playerTwoInput.value.trim() || "Player 2";

    GameController.setPlayers(
        createPlayer(name1, "X"),
        createPlayer(name2, "O")
    );

    GameController.resetGame();

    DisplayController.renderGame();
});

restartButton.addEventListener("click", () => {
    GameController.resetGame();
    DisplayController.renderGame();
});

function setPlayers(playerOne, playerTwo) {
    players[0] = playerOne;
    players[1] = playerTwo;

    return {
    playRound,
    getCurrentPlayer,
    getGameStatus,
    resetGame,
    setPlayers
};
}

DisplayController.renderGame();