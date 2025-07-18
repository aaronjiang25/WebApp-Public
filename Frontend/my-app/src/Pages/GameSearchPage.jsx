import React, { useState, useRef } from 'react';
import '../cssFile/gamesearchpage.css';

function GameSearchPage() {
  const [query, setQuery] = useState('');
  const [games, setGames] = useState([]);
  const [error, setError] = useState('');
  const trackRef = useRef(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(
        `http://localhost:3001/api/games/search?query=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setGames(data);
      setError('');
    } catch {
      setError('Failed to load games. Try again later.');
    }
  };

  const scroll = (dir) => {
    if (!trackRef.current) return;
    const offset = trackRef.current.clientWidth;
    trackRef.current.scrollBy({
      left: dir === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  return (
    <div className="search-wrapper">
      {}
      <div className="search-container">
        <h1 className="search-header">Search for a Game</h1>
        <input
          className="search-input"
          placeholder="Type the name of a game..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {games.length > 0 && (
        <div className="carousel-container">
          <button className="carousel-button left" onClick={() => scroll('left')}>‹</button>
          <div className="carousel-track" ref={trackRef}>
            {games.map(game => (
              <div key={game.id} className="game-card">
                <img src={game.background_image} alt={game.name} className="game-image" />
                <div className="game-info">
                  <h3 className="game-title">{game.name}</h3>
                  <p className="game-date">{game.released}</p>
                  <p className="game-rating" >Rating: {game.rating} / 5</p>
                </div>
              </div>
            ))}
          </div>
          <button className="carousel-button right" onClick={() => scroll('right')}>›</button>
        </div>
      )}
    </div>
  );
}

export default GameSearchPage;
