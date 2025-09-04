import React from 'react'
import TicTacToe from './component/TicTacToe';
import RockPaperScissors from './component/RockPaperScissors';
import FrontPage from './component/FrontPage';
import {Routes,Route} from "react-router-dom"

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<FrontPage/>} />
      <Route path='/tic-tac-toe' element={<TicTacToe/>} />
      <Route path='/rock-paper-scissors' element={<RockPaperScissors/>} />
    </Routes>
    </>
  )
}

export default App
