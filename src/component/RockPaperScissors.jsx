import React, { useState } from 'react';
import '../../public/css/style2.css'

function RockPaperScissors() {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [msg, setMsg] = useState('Play your move');

  const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
  };

  const drawGame = () => {
    setMsg('Game was Draw. Play again.');
  };

  const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
      setUserScore(prevScore => prevScore + 1);
      setMsg(`You win! Your ${userChoice} beats ${compChoice}`);
    } else {
      setCompScore(prevScore => prevScore + 1);
      setMsg(`You lost. ${compChoice} beats your ${userChoice}`);
    }
  };

  const playGame = (userChoice) => {
    // Generate computer choice
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
      // Draw Game
      drawGame();
    } else {
      let userWin = true;
      if (userChoice === "rock") {
        // scissors, paper
        userWin = compChoice === "paper" ? false : true;
      } else if (userChoice === "paper") {
        // rock, scissors
        userWin = compChoice === "scissors" ? false : true;
      } else {
        // rock, paper
        userWin = compChoice === "rock" ? false : true;
      }
      showWinner(userWin, userChoice, compChoice);
    }
  };

  return (
    <div>
      <h1>Rock Paper Scissors</h1>
      <div className="choices">
        <div className="choice" id="rock" onClick={() => playGame('rock')}>
          <img src="../../public/images/rock.png" alt="Rock" />
        </div>
        <div className="choice" id="paper" onClick={() => playGame('paper')}>
          <img src="../../public/images/paper.png" alt="Paper" />
        </div>
        <div className="choice" id="scissors" onClick={() => playGame('scissors')}>
          <img src="../../public/images/scissors.png" alt="Scissors" />
        </div>
      </div>

      <div className="score-board">
        <div className="score">
          <p id="user-score">{userScore}</p>
          <p>You</p>
        </div>
        <div className="score">
          <p id="comp-score">{compScore}</p>
          <p>Computer</p>
        </div>
      </div>

      <div className="msgs-container">
        <p id="msg">{msg}</p>
      </div>
    </div>
  );
}

export default RockPaperScissors;
