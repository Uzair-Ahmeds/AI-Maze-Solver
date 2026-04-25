import React, { useState, useEffect, useRef } from 'react';
import './MazeGrid.css';
import Comparison from './Comparison';

const MazeGrid = ({ mazeData, onMazeComplete }) => {
  const [maze, setMaze] = useState(mazeData);

  if (!maze) {
    return <div>Loading Maze...</div>; // Or some other placeholder
  }

  const initialPosition = { row: 1, col: 1 };
  const endPosition = { row: maze.length - 2, col: maze[0].length - 2 };

  const [playerPosition, setPlayerPosition] = useState(initialPosition);
  const [steps, setSteps] = useState(0);
  const [path, setPath] = useState([initialPosition]);
  
  // State for AI solution
  const [aiPath, setAiPath] = useState([]);
  const [aiVisited, setAiVisited] = useState([]);
  const [animatedVisited, setAnimatedVisited] = useState([]);
  const [animatedPath, setAnimatedPath] = useState([]);
  const [isSolving, setIsSolving] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs');

  // State for comparison
  const [playerFinishTime, setPlayerFinishTime] = useState(null);
  const [aiStats, setAiStats] = useState(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    setMaze(mazeData);
    handleReset();
  }, [mazeData]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [playerPosition, path, playerFinishTime]);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleKeyDown = (e) => {
    if (playerFinishTime) return; // Disable movement after finishing
    if (!startTimeRef.current) {
      startTimeRef.current = performance.now();
    }

    const { row, col } = playerPosition;
    let newRow = row;
    let newCol = col;

    switch (e.key) {
      case 'ArrowUp': newRow -= 1; break;
      case 'ArrowDown': newRow += 1; break;
      case 'ArrowLeft': newCol -= 1; break;
      case 'ArrowRight': newCol += 1; break;
      default: return;
    }

    if (
      newRow >= 0 && newRow < maze.length &&
      newCol >= 0 && newCol < maze[0].length &&
      maze[newRow][newCol] === 0
    ) {
      const newPosition = { row: newRow, col: newCol };
      setPlayerPosition(newPosition);
      setPath(prevPath => [...prevPath, newPosition]);
      setSteps(prevSteps => prevSteps + 1);

      if (newRow === endPosition.row && newCol === endPosition.col) {
        const endTime = performance.now();
        const timeTaken = endTime - startTimeRef.current;
        setPlayerFinishTime(timeTaken);
        if (onMazeComplete) {
          onMazeComplete({ steps: steps + 1, time: timeTaken });
        }
      }
    }
  };

  const handleUndo = () => {
    if (path.length <= 1) return;

    const newPath = path.slice(0, -1);
    setPath(newPath);
    setPlayerPosition(newPath[newPath.length - 1]);
    setSteps(prevSteps => prevSteps - 1);
  };

  const handleReset = () => {
    setPlayerPosition(initialPosition);
    setPath([initialPosition]);
    setSteps(0);
    setAiPath([]);
    setAiVisited([]);
    setAnimatedVisited([]);
    setAnimatedPath([]);
    setPlayerFinishTime(null);
    setAiStats(null);
    startTimeRef.current = null;
  };

  const handleRunAI = async () => {
    setIsSolving(true);
    setAnimatedVisited([]);
    setAnimatedPath([]);
    setAiPath([]);
    setAiVisited([]);

    const payload = {
      maze: maze,
      start: [initialPosition.row, initialPosition.col],
      end: [endPosition.row, endPosition.col],
      algorithm: selectedAlgorithm
    };

    try {
      const response = await fetch("http://localhost:5000/solve", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      
      setAiStats({
        algorithm: selectedAlgorithm.replace('_', ' ').toUpperCase(),
        pathLength: result.path.length,
        visitedCount: result.visited.length,
        time: result.execution_time_ms
      });

      // Animate visited nodes
      const visitedNodes = result.visited || [];
      for (const node of visitedNodes) {
        setAnimatedVisited(prev => [...prev, node]);
        await sleep(15); // Animation delay for visited nodes
      }

      // Animate final path
      const pathNodes = result.path || [];
      for (const node of pathNodes) {
        setAnimatedPath(prev => [...prev, node]);
        await sleep(40); // Slower animation for the final path
      }

      setAiVisited(visitedNodes);
      setAiPath(pathNodes);

    } catch (error) {
      console.error("Error solving maze with AI:", error);
    } finally {
      setIsSolving(false);
    }
  };

  return (
    <div className="maze-container">
      <h2>Maze Challenge</h2>
      <div className="stats-container">
        <p>Steps: {steps}</p>
        <p>Player: ({playerPosition.row}, {playerPosition.col})</p>
        <p>Target: ({endPosition.row}, {endPosition.col})</p>
      </div>
      <div className="controls-container">
        <button onClick={handleUndo} disabled={path.length <= 1}>Undo</button>
        <button onClick={handleReset}>Reset</button>
        <div className="algorithm-selector">
          <label htmlFor="algo-select">Algorithm:</label>
          <select 
            id="algo-select"
            value={selectedAlgorithm} 
            onChange={(e) => setSelectedAlgorithm(e.target.value)}
            disabled={isSolving}
          >
            <option value="bfs">BFS</option>
            <option value="dfs">DFS</option>
            <option value="a_star">A*</option>
          </select>
        </div>
        <button onClick={handleRunAI} disabled={isSolving} className="ai-button">
          {isSolving ? 'Solving...' : `Run ${selectedAlgorithm.replace('_', ' ').toUpperCase()}`}
        </button>
      </div>
      <div className="maze-grid" style={{ gridTemplateColumns: `repeat(${maze[0].length}, 1fr)` }}>
        {maze.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const isPlayer = rowIndex === playerPosition.row && colIndex === playerPosition.col;
            const isTarget = rowIndex === endPosition.row && colIndex === endPosition.col;
            const isPlayerPath = path.some(p => p.row === rowIndex && p.col === colIndex);
            
            const isAiAnimatedPathNode = animatedPath.some(p => p[0] === rowIndex && p[1] === colIndex);
            const isAiAnimatedVisitedNode = animatedVisited.some(p => p[0] === rowIndex && p[1] === colIndex);

            let cellClass = `maze-cell ${cell === 1 ? 'wall' : 'path'}`;
            if (isPlayer) cellClass += ' player';
            else if (isTarget) cellClass += ` target ${playerFinishTime ? 'goal-reached' : ''}`;
            else if (isAiAnimatedPathNode) cellClass += ' ai-path';
            else if (isAiAnimatedVisitedNode) cellClass += ' ai-visited';
            else if (isPlayerPath) cellClass += ' visited';

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={cellClass}
                title={`Row: ${rowIndex}, Col: ${colIndex}`}
              />
            );
          })
        )}
      </div>
      {playerFinishTime && (
        <div className="goal-modal">
          <div className="goal-modal-content">
            <h2>🎉 Goal Reached! 🎉</h2>
            <div className="final-stats">
              <p>Your Steps: {steps}</p>
              <p>Your Time: {(playerFinishTime / 1000).toFixed(2)}s</p>
            </div>
            <button onClick={handleReset} className="play-again-button">Play Again</button>
          </div>
        </div>
      )}
      {playerFinishTime && aiStats && (
        <Comparison 
          playerStats={{ steps: steps, time: playerFinishTime }}
          aiStats={aiStats}
        />
      )}
      <div className="controls-hint">
        <p>Use arrow keys to move the player</p>
      </div>
    </div>
  );
};

export default MazeGrid;
