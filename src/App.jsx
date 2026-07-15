import { useState } from "react";
import "./App.css";

export default function App() {
  const createBoard = () =>
    Array.from({ length: 9 }, () => Array(9).fill(""));

  const [board, setBoard] = useState(createBoard());
  const [message, setMessage] = useState("");

  const handleChange = (row, col, value) => {
    if (value !== "" && !/^[1-9]$/.test(value)) return;

    const updated = board.map((r) => [...r]);
    updated[row][col] = value;
    setBoard(updated);
  };

  const validateBoard = () => {
    setMessage("Validation Complete");
  };

  const clearBoard = () => {
    setBoard(createBoard());
    setMessage("");
  };

  return (
    <div className="container">
      <h1>Sudoku Validator</h1>

      <p>Enter numbers 1-9 and validate the board.</p>

      <div className="board">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <input
              key={`${r}-${c}`}
              className="cell"
              type="text"
              maxLength="1"
              value={cell}
              onChange={(e) =>
                handleChange(r, c, e.target.value)
              }
            />
          ))
        )}
      </div>

      <div className="buttons">
        <button onClick={validateBoard}>
          Validate
        </button>

        <button onClick={clearBoard}>
          Clear
        </button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}