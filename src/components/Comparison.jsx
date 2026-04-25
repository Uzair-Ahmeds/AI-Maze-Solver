import React from 'react';
import './Comparison.css';

const Comparison = ({ playerStats, aiStats }) => {
  if (!playerStats || !aiStats) {
    return null;
  }

  const playerSteps = playerStats.steps;
  const aiSteps = aiStats.pathLength;
  const playerTime = playerStats.time;
  const aiTime = aiStats.time;

  const stepsWinner = playerSteps < aiSteps ? 'Player' : 'AI';
  const timeWinner = playerTime < aiTime ? 'Player' : 'AI';

  return (
    <div className="comparison-container">
      <h2>Performance Comparison</h2>
      <div className="comparison-grid">
        <div className="comparison-header">Metric</div>
        <div className="comparison-header">Player</div>
        <div className="comparison-header">AI ({aiStats.algorithm})</div>

        <div className="metric-name">Path Length</div>
        <div className={`metric-value ${stepsWinner === 'Player' ? 'winner' : ''}`}>{playerSteps} steps</div>
        <div className={`metric-value ${stepsWinner === 'AI' ? 'winner' : ''}`}>{aiSteps} steps</div>

        <div className="metric-name">Time Taken</div>
        <div className={`metric-value ${timeWinner === 'Player' ? 'winner' : ''}`}>{playerTime.toFixed(2)} ms</div>
        <div className={`metric-value ${timeWinner === 'AI' ? 'winner' : ''}`}>{aiTime.toFixed(2)} ms</div>
        
        <div className="metric-name">Nodes Visited</div>
        <div className="metric-value">-</div>
        <div className="metric-value">{aiStats.visitedCount}</div>
      </div>
      <div className="summary">
        <p>Path Length: <strong>{stepsWinner}</strong> won with a shorter path.</p>
        <p>Time: <strong>{timeWinner}</strong> was faster.</p>
      </div>
    </div>
  );
};

export default Comparison;
