import React, { useState } from 'react';

const GameSearch = () => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', query);
    // Logic to fetch games can go here
  };

  return (
    <div>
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
  );
};

export default GameSearch;