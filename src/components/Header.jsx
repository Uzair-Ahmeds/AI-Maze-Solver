import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <h1>React Maze Solver</h1>
      <p className="instructions">
        Use the arrow keys to navigate the maze, or select an AI algorithm to solve it for you.
      </p>
    </header>
  );
};

export default Header;
