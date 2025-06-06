import '../cssFile/gamesearchpage.css'
import React, { useState } from 'react';


function GameSearchPage() {
  const [query, setQuery] = useState('');
  
    const handleSearch = () => {
      console.log('Searching for:', query);
      // Logic to fetch games can go here
    };
  
  return (
    <div className="App">
      <div className="search-container">
        <h1 className="search-header">Search for a Game</h1>
        <input
        type="text"
        className="search-input"
        placeholder="Type the name of a game..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="search-button" onClick={handleSearch}>
        Search
      </button>
      </div>
    </div>
  );
}

export default GameSearchPage;

