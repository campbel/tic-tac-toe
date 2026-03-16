import { useState } from 'react'
import './App.css'

function Square({ value, onClick, highlight }) {
  return (
    <button
      className={`square${highlight ? ' square--win' : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  )
}

function Board({ squares, onPlay }) {
  const winner = calculateWinner(squares)

  function handleClick(i) {
    if (squares[i] || winner) return
    const next = squares.slice()
    const xIsNext = squares.filter(Boolean).length % 2 === 0
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  const winLine = winner ? winner.line : []
  const filled = squares.filter(Boolean).length
  const status = winner
    ? `Winner: ${winner.player}`
    : filled === 9
    ? "It's a draw!"
    : `Next: ${filled % 2 === 0 ? 'X' : 'O'}`

  return (
    <div>
      <div className="status">{status}</div>
      <div className="board">
        {squares.map((sq, i) => (
          <Square
            key={i}
            value={sq}
            onClick={() => handleClick(i)}
            highlight={winLine.includes(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [step, setStep] = useState(0)

  const current = history[step]

  function handlePlay(next) {
    const newHistory = history.slice(0, step + 1).concat([next])
    setHistory(newHistory)
    setStep(newHistory.length - 1)
  }

  function resetGame() {
    setHistory([Array(9).fill(null)])
    setStep(0)
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <Board squares={current} onPlay={handlePlay} />
      <div className="game-controls">
        <button className="btn-reset" onClick={resetGame}>
          New Game
        </button>
        {history.length > 1 && (
          <div className="history">
            <p>Move history</p>
            <ol>
              {history.map((_, move) => (
                <li key={move}>
                  <button
                    className={`move-btn${move === step ? ' move-btn--active' : ''}`}
                    onClick={() => setStep(move)}
                  >
                    {move === 0 ? 'Start' : `Move #${move}`}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ]
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] }
    }
  }
  return null
}
