import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./WINNING_COMBINATIONS";
import GameOver from "./components/GameOver";

const PLAYERS = {
  X : 'player 1',
  O : 'player 2'
};


const INITIAL_GAME_BOARD = [
  [null,null,null],
  [null,null,null],
  [null,null,null],
];



function derivedActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if(gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }
   
  return currentPlayer;
}


function deriveWinner(gameBoard,players) {
  let winner;

  for (const combination of WINNING_COMBINATIONS){
    const firstSqureSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSqureSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSqureSymbol = gameBoard[combination[2].row][combination[2].column];

    if (firstSqureSymbol &&
      firstSqureSymbol === secondSqureSymbol &&
      firstSqureSymbol === thirdSqureSymbol
    ){
      winner = players[firstSqureSymbol];
    }
  }
  return winner;
}

function deriveGameBoard (gameTurns) {
  let gameBoard = [...INITIAL_GAME_BOARD.map(array =>[...array])];

  for (const turn of gameTurns ) {
      const {squre , player} = turn;  
      const {row , col } = squre;

      gameBoard[row][col] = player;
  }
  return gameBoard;
}


function App() {
  const [players, setPlayers] = useState(PLAYERS)
  const [gameTurns,setGameTurns] = useState([]);
  

  const activePlayer = derivedActivePlayer(gameTurns);

 const gameBoard = deriveGameBoard(gameTurns);

  const winner = deriveWinner(gameBoard,players);
 
  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSqure(rowIndex,colIndex) {
    setGameTurns(prevTurns =>{
      const currentPlayer = derivedActivePlayer(prevTurns);

      const updatedTurns = [{ squre: { row: rowIndex , col: colIndex}, player: currentPlayer},
        ...prevTurns];

        return updatedTurns;
    });
  }

  function handleReStart () {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol,newName) {
    setPlayers(prevPlayers =>{
      return {
        ...prevPlayers,
        [symbol]: newName
      };
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player 
          initialName={PLAYERS.X}
          symbol="X" 
          isActive={activePlayer==='X'}
          onChangeName={handlePlayerNameChange}/>

          <Player 
          initialName={PLAYERS.O} 
          symbol="O" 
          isActive={activePlayer==='O'}
          onChangeName={handlePlayerNameChange}/>
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleReStart}/>}
        <GameBoard 
        onSelectSqure={handleSelectSqure} 
        board = {gameBoard}
        /> 
      </div>
      <Log turns={gameTurns}/>
    </main>
    );
}

export default App
