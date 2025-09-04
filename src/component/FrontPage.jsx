import React from 'react';
import { Link } from 'react-router-dom';
import '../../public/css/style.css';
import ticTacToeImage from '../../public/images/Tic_tac_toe.jpg';
import rockPaperScissorsImage from '../../public/images/Rock-paper-scissors.jpg';

const FrontPage = () => {
    return (
      <div className="front-page">
        <h2>Welcome to our Game Hub!</h2>
        <div className="games-container">
          <div className="game-container">
            <h2 className="game-title">Tic Tac Toe</h2>
            <img src={ticTacToeImage} alt="Tic Tac Toe" className="game-image" />
            <Link to="/tic-tac-toe" className="game-link">Play Tic Tac Toe</Link>
          </div>
          <div className="game-container">
            <h2 className="game-title">Rock Paper Scissors</h2>
            <img src={rockPaperScissorsImage} alt="Rock Paper Scissors" className="game-image" />
            <Link to="/rock-paper-scissors" className="game-link">Play Rock Paper Scissors</Link>
          </div>
        </div>
      </div>
    );
  }
  
export default FrontPage;
