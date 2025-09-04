import React, { useState } from 'react';
import '../../public/css/style1.css';

function TicTacToe() {
  const [turnO, setTurnO] = useState(true);
  const [count, setCount] = useState(0);
  const [winner, setWinner] = useState('');
  const [draw, setDraw] = useState(false);

  const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
  ];

  const resetGame = () => {
    setTurnO(true);
    setCount(0);
    enableBoxes();
    const msgContainer = document.querySelector(".msg-container");
    msgContainer.classList.add("hide");
  };

  const boxes = Array.from({ length: 9 }, (_, i) => i);

  const handleClick = (index) => {
    return () => {
      if (turnO) {
        // playerO
        document.querySelector(`.box${index}`).innerText = "O";
        setTurnO(false);
      } else {
        // playerX
        document.querySelector(`.box${index}`).innerText = "X";
        setTurnO(true);
      }
      const box = document.querySelector(`.box${index}`);
      box.disabled = true;
      setCount((prevCount) => prevCount + 1);

      const isWinner = checkWinner();

      if (count === 9 && !isWinner) {
        gameDraw();
      }
    };
  };

  const gameDraw = () => {
    const msg = document.querySelector("#msg");
    msg.innerText = `Game was a Draw.`;
    const msgContainer = document.querySelector(".msg-container");
    msgContainer.classList.remove("hide");
    disableBoxes();
  };

  const disableBoxes = () => {
    boxes.forEach((index) => {
      const box = document.querySelector(`.box${index}`);
      box.disabled = true;
    });
  };

  const enableBoxes = () => {
    boxes.forEach((index) => {
      const box = document.querySelector(`.box${index}`);
      box.disabled = false;
      box.innerText = "";
    });
  };

  const showWinner = (winner) => {
    const msg = document.querySelector("#msg");
    msg.innerText = `Congratulations, Winner is ${winner}`;
    const msgContainer = document.querySelector(".msg-container");
    msgContainer.classList.remove("hide");
    disableBoxes();
  };

  const checkWinner = () => {
    for (let pattern of winPatterns) {
      let pos1Val = document.querySelector(`.box${pattern[0]}`).innerText;
      let pos2Val = document.querySelector(`.box${pattern[1]}`).innerText;
      let pos3Val = document.querySelector(`.box${pattern[2]}`).innerText;

      if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
        if (pos1Val === pos2Val && pos2Val === pos3Val) {
          showWinner(pos1Val);
          return true;
        }
      }
    }
  };

  return (
    <div>
      <div className="msg-container hide">
        <p id="msg">Winner</p>
        <button id="new-btn" onClick={resetGame}>New Game</button>
      </div>
      <main>
        <h1>Tic Tac Toe</h1>
        <div className="container">
          <div className="game">
            {boxes.map((index) => (
              <button key={index} className={`box box${index}`} onClick={handleClick(index)}></button>
            ))}
          </div>
        </div>
        <button id="reset-btn" onClick={resetGame}>Reset Game</button>
      </main>
    </div>
  );
}

export default TicTacToe;
