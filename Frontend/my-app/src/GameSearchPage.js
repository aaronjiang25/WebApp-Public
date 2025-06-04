import React from 'react';
import './App.css';
import GameSearch from './GameSearch';

function GameSearchPage() {
  return (
    <div className="App">
      <div className="search-container">
        <h1 className="search-header">Search for a Game</h1>
        <GameSearch />
      </div>
    </div>
  );
}

export default GameSearchPage;
