import '../cssFile/gamesearchpage.css';
import React, { useState } from 'react';

function GameSearchPage() {
  const [query, setQuery] = useState('');
  const [games, setGames] = useState([]);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      const res = await fetch(`http://localhost:3001/api/games/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setGames(data);
      setError('');
    } catch (err) {
      console.error('Error fetching games:', err);
      setError('Failed to load games. Try again later.');
    }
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

        {error && <p className="error">{error}</p>}

        <div className="results-grid">
          {games.map((game) => (
            <div key={game.id} className="game-card">
              <img src={game.background_image} alt="" 
              className="game-image"
              />
              <div className='game-info'>
                <h3 className='game-title'>{game.name}</h3>
                <p className='game-date'>{game.released}</p>
                <p className='game-rating'>Rating: {game.rating} / 5</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GameSearchPage;
