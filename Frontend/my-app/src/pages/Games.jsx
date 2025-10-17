import React, { useState, useEffect, useRef } from 'react';
import '../cssFile/games.css';

const GENRES = ['Action', 'Adventure', 'RPG', 'Strategy', 'Puzzle'];
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Switch', 'Mobile'];

export default function Games() {
    const [isGenreOpen,    setIsGenreOpen]    = useState(false);
    const [selectedGenre,  setSelectedGenre]  = useState('');
    const genreRef = useRef(null);
  
    const [isPlatformOpen,   setIsPlatformOpen]   = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState('');
    const platformRef = useRef(null);

    const [details, setDetails] = useState('');
  
    const [games,   setGames]   = useState([]);
    const [loading, setLoading] = useState(false);
    const [error,   setError]   = useState(null);
  
    const toggleGenre    = () => setIsGenreOpen(o => !o);
    const togglePlatform = () => setIsPlatformOpen(o => !o);
  
    const handleSelectGenre = (g) => {
      setSelectedGenre(g);
      setIsGenreOpen(false);
    };
    const handleSelectPlatform = (p) => {
      setSelectedPlatform(p);
      setIsPlatformOpen(false);
    };
  
    // close dropdowns when clicking outside
    useEffect(() => {
      const onClickOutside = e => {
        if (genreRef.current && !genreRef.current.contains(e.target)) {
          setIsGenreOpen(false);
        }
        if (platformRef.current && !platformRef.current.contains(e.target)) {
          setIsPlatformOpen(false);
        }
      };
      document.addEventListener('mousedown', onClickOutside);
      return () => document.removeEventListener('mousedown', onClickOutside);
    }, []);
  
    // fetch recommendations from backend
    const getRecommendations = async () => {
      if (!selectedGenre || !selectedPlatform) return;
  
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/games/recommendations?genre=${(selectedGenre)}&platform=${(selectedPlatform)}`
        );
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        const data = await res.json();
        setGames(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    const submitOnModEnter = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') getRecommendations();
    };
  
    return (
      <div id="center">
        <h1>Let's Find The Perfect Game For You</h1>
        <h2>Please Tell Us What You Are Looking For</h2>
  
        {/* Genre Dropdown */}
        <div className="dropdown" ref={genreRef}>
          <button onClick={toggleGenre} className="dropbtn">
            {selectedGenre || 'Select Genre'} ▾
          </button>
          {isGenreOpen && (
            <div className="dropdown-content">
              {GENRES.map(g => (
                <button
                  key={g}
                  className="dropdown-item"
                  onClick={() => handleSelectGenre(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>
  
        {/* Platform Dropdown */}
        <div className="dropdown" ref={platformRef}>
          <button onClick={togglePlatform} className="dropbtn">
            {selectedPlatform || 'Select Platform'} ▾
          </button>
          {isPlatformOpen && (
            <div className="dropdown-content">
              {PLATFORMS.map(p => (
                <button
                  key={p}
                  className="dropdown-item"
                  onClick={() => handleSelectPlatform(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* {Text Area} */}
        <div className='chatbox'> 
        <label className='chatlabel'>Anything else we should know?</label>
        <textarea className="chat-input" 
        rows={4}
        placeholder={`e.g., "love co-op roguelikes, motion sickness sensitive, under $20, story-first not grindy"`}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        onKeyDown={submitOnModEnter}
        >
        </textarea>
        <div className="hint">Press ⌘/Ctrl + Enter to submit</div>
        </div>


        {/* Fetch button */}
        <button
          onClick={getRecommendations}
          className="recommend-btn"
          disabled={!selectedGenre || !selectedPlatform || loading}
        >
          {loading ? 'Loading…' : 'Get Recommendations'}
        </button>
  
        {/* Error */}
        {error && <p className="error">Error: {error}</p>}
  
        {/* Results */}
        <ul className="results-list">
          {games.map(game => (
            <li key={game.title} className="result-item">
              <h3>{game.title} <small>({game.price})</small></h3>
              <p>{game.shortDescription}</p>
              <p><em>Genres:</em> {game.genres.join(', ')} — <em>Platform:</em> {game.platform}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }