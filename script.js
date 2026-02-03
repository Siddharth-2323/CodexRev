const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const updateStatus = (message) => {
  statusText.textContent = message;
};

const checkWinner = () => {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
};

const handleMove = (event) => {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.disabled = true;

  const winningCombo = checkWinner();
  if (winningCombo) {
    winningCombo.forEach((cellIndex) => {
      cells[cellIndex].classList.add("win");
    });
    updateStatus(`${currentPlayer} wins! 🎉`);
    gameActive = false;
    return;
  }

  if (board.every((value) => value)) {
    updateStatus("It\'s a draw. Try again?");
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`${currentPlayer}\'s turn`);
};

const resetGame = () => {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("win");
  });
  updateStatus("X goes first");
};

cells.forEach((cell) => {
  cell.addEventListener("click", handleMove);
});

resetButton.addEventListener("click", resetGame);
