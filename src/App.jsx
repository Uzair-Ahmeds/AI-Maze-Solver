import React, { useState } from 'react';
import MazeGrid from './components/MazeGrid';
import Header from './components/Header';
import { generateMaze } from './utils/mazeGenerator';
import './App.css';

const initialMaze = generateMaze(15, 11); // Initial maze size

function App() {
  const [mazeData, setMazeData] = useState(initialMaze);
  const [playerStats, setPlayerStats] = useState(null);

  const handleGenerateNewMaze = () => {
    setPlayerStats(null);
    setMazeData(generateMaze(15, 11)); // Generate a new maze of the same size
  };

  const handleMazeComplete = (stats) => {
    setPlayerStats(stats);
  };

  return (
    <div className="App">
      <Header />
      <main>
        <div className="app-controls">
          <button onClick={handleGenerateNewMaze} className="generate-button">
            Generate New Maze
          </button>
        </div>
        <MazeGrid mazeData={mazeData} onMazeComplete={handleMazeComplete} />
      </main>
    </div>
  );
}

export default App;
