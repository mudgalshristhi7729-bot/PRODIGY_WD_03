const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let ai = "O";
let gameActive = true;

// Winning combinations
const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Hover preview
cells.forEach(cell => {
    cell.addEventListener('mouseenter', () => {
        const index = cell.dataset.index;
        if(board[index] === "" && gameActive) cell.setAttribute('data-preview', player);
    });
    cell.addEventListener('mouseleave', () => {
        cell.removeAttribute('data-preview');
    });
});

// Human click
function handleCellClick(e) {
    const index = e.target.dataset.index;
    if(board[index] !== "" || !gameActive) return;

    makeMove(index, player);
    if(gameActive) {
        status.textContent = "AI is thinking...";
        setTimeout(aiMove, 500); // AI delay
    }
}

// Make a move
function makeMove(index, currentPlayer) {
    board[index] = currentPlayer;
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add('animate');
    checkWinner(currentPlayer);
}

// AI logic
function aiMove() {
    let index = findBestMove();
    makeMove(index, ai);
}

// AI: win > block > random
function findBestMove() {
    for(let i=0;i<board.length;i++){
        if(board[i] === "") { board[i]=ai; if(checkWinnerReturn(ai)){board[i]=""; return i;} board[i]=""; }
    }
    for(let i=0;i<board.length;i++){
        if(board[i] === "") { board[i]=player; if(checkWinnerReturn(player)){board[i]=""; return i;} board[i]=""; }
    }
    let empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
    return empty[Math.floor(Math.random()*empty.length)];
}

// Check winner for logic
function checkWinnerReturn(currentPlayer) {
    return winConditions.some(condition=>{
        const [a,b,c]=condition;
        return board[a]===currentPlayer && board[b]===currentPlayer && board[c]===currentPlayer;
    });
}

// Check winner and highlight
function checkWinner(currentPlayer) {
    let roundWon=false;
    let winningCells=[];
    for(let condition of winConditions){
        const [a,b,c]=condition;
        if(board[a]===currentPlayer && board[b]===currentPlayer && board[c]===currentPlayer){
            roundWon=true;
            winningCells=[a,b,c];
            break;
        }
    }

    if(roundWon){
        winningCells.forEach(i=>cells[i].classList.add('win-cell'));
        status.textContent = currentPlayer===player ? "You win! 🎉" : "AI wins! 🤖";
        gameActive=false;
        return;
    }

    if(!board.includes("")){
        status.textContent="It's a tie! 🤝";
        gameActive=false;
    } else {
        status.textContent = gameActive ? (currentPlayer===player?"AI's turn":"Your turn") : "";
    }
}

// Reset
function resetGame() {
    board=["","","","","","","","",""];
    gameActive=true;
    cells.forEach(cell=>{
        cell.textContent="";
        cell.classList.remove('animate','win-cell');
        cell.removeAttribute('data-preview');
    });
    status.textContent="Your turn";
}

// Event listeners
cells.forEach(cell=>cell.addEventListener('click',handleCellClick));
resetBtn.addEventListener('click',resetGame);

// Initial status
status.textContent="Your turn";
