
const container = document.querySelector(".container");
const disc = document.querySelector(".disc");
const pl = disc.querySelector("#player");
const gm = disc.querySelector("#game");
const start = document.querySelector(".start");
const name1 = document.querySelector("#pl1");
const name2 = document.querySelector("#pl2");
const save = document.querySelector("#save");
start.textContent ="Restart"
let gameOver = false;
let p1 = "Player One";
let p2 = "Player Two";
let game;
save.addEventListener("click", ()=>{
    p1 = name1.value;
    p2 = name2.value;
    game = GameController(p1, p2)
})
const MakeBoard = (() => {
    const rows = 3;
    const columns = 3;
    const board = [];
    const reset = ()=>{
        for (let i=0; i < rows; i++){
            for (let j=0; j< columns; j++){
                board[i][j] = Cell()
            }
        }
    }
    for (let i = 0; i < rows; i++){
        board[i] = [];
        for (let j = 0; j < columns; j++){
            board[i].push(Cell())
            const box = document.createElement("button");
            box.classList.add("box");
            box.dataset.row = i;
            box.dataset.column = j;
            box.addEventListener("click", (e)=>{
                if (gameOver){
                    return
                }else{
                    const {row, column} = e.target.dataset;
                    game.playRound(Number(row), Number(column));
                    box.style.backgroundColor = "grey";
                    box.textContent = game.getActivePlayer().token;
                }

            })
            container.appendChild(box);            
        }
    }
    const getBoard = () => board;
    const check = (row, column, player) => {
        const cell = board[row][column];
        if (cell.getValue() !== 0) return false
        cell.choose(player)
        return true
    }
    return {
        getBoard, check, reset
    }
})();
function Cell(){
    let value = 0;
    const choose = (player) => {
        value = player
    }
    const getValue = () => value;
    return {
        choose, getValue
    }
}
const GameController = (
    playerOneName = "P1",
    playerTwoName = "P2"
) => {
    const board = MakeBoard
    const players = [
        {
            name: playerOneName,
            token: "O"
        },
        {
            name: playerTwoName,
            token: "X"
        },
    ];
    let activePlayer = players[0];
    const switchPlayer = () => activePlayer = activePlayer === players[0] ? players[1] : players[0];
    const getActivePlayer = () => activePlayer;
    const printNewRound = () => {
        pl.textContent = `${getActivePlayer().name}'s turn.`
    };
    const reset = ()=>{
        board.reset()
        activePlayer = players[0]
        gameOver = false;
    }
    const playRound = (row, column) => {
        if (gameOver) return
        const player = getActivePlayer().token
        if (!board.check(row, column, player)) return
        board.check(row, column, player)
        if (winCheck()){
            win();
            gameOver = true
            switchPlayer()
            return
        }else{
            if(brd.every((row)=> row.every((cell)=> cell.getValue() !== 0))){
                gm.textContent = "Tie";
                pl.textContent = ""
                gameOver = true
                return
            }
        }
        switchPlayer()
        printNewRound()
    }
    const win = ()=>{
        gm.textContent = `${getActivePlayer().name} Win!`
        pl.textContent = ""
    }
    const brd = board.getBoard()
    const winCheck = ()=>{
        const t = getActivePlayer().token;
        const is = (row, column) =>{
            return brd[row][column].getValue() === t;
        }
        for (let i = 0; i< 3; i++){
            if (is(i,0) && is(i,1) && is(i,2)) return true;
            if (is(0,i) && is(1,i) && is(2,i)) return true;
        }
        
        return (is(0,0) && is(1,1) && is(2,2) || is(0,2) && is(2,0) && is(1,1));
    }
    printNewRound()
    return{
        playRound, getActivePlayer, printNewRound, reset
    }
};
const render = ()=>{
    const matchData = MakeBoard.getBoard()
    const boxes = document.querySelectorAll(".box");
    boxes.forEach((box)=>{
        const value = matchData[box.dataset.row][box.dataset.column].getValue()
        box.textContent = value === 0 ? "" : value;
        box.style.backgroundColor = box.style.backgroundColor === "grey" ? "beige" : "beige"
    })
}
start.addEventListener("click", ()=>{
    game.reset()
    gm.textContent = ""
    render()
})