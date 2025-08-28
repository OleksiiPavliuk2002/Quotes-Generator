import React, { useState, useEffect } from 'react';
import './App.css';
import { quotes } from './quotes';

function App() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [fadeClass, setFadeClass] = useState('fade-in');

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteQuotes');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favoriteQuotes', JSON.stringify(favorites));
  }, [favorites]);

  const getRandomQuote = () => {
    setFadeClass('');
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);
      setFadeClass('fade-in');
    }, 150);
  };

  const copyToClipboard = () => {
    const text = `"${currentQuote.text}" - ${currentQuote.author}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('Quote copied to clipboard!');
    });
  };

  const toggleFavorite = () => {
    const isAlreadyFavorite = favorites.some(fav => 
      fav.text === currentQuote.text && fav.author === currentQuote.author
    );

    if (isAlreadyFavorite) {
      setFavorites(favorites.filter(fav => 
        !(fav.text === currentQuote.text && fav.author === currentQuote.author)
      ));
    } else {
      setFavorites([...favorites, currentQuote]);
    }
  };

  const removeFavorite = (quoteToRemove) => {
    setFavorites(favorites.filter(fav => 
      !(fav.text === quoteToRemove.text && fav.author === quoteToRemove.author)
    ));
  };

  const isFavorite = favorites.some(fav => 
    fav.text === currentQuote.text && fav.author === currentQuote.author
  );

  return (
    <div className="App">
      <div className="quote-container">
        <div className={`quote-content ${fadeClass}`}>
          <div className="quote-text">
            {currentQuote.text}
          </div>
          <div className="quote-author">
            {currentQuote.author}
          </div>
        </div>

        <div className="button-group">
          <button className="btn btn-primary" onClick={getRandomQuote}>
            <i className="fas fa-sync-alt"></i>
            New Quote
          </button>
          
          <button className="btn btn-secondary" onClick={copyToClipboard}>
            <i className="fas fa-copy"></i>
            Copy
          </button>
          
          <button 
            className={`btn btn-favorite ${isFavorite ? 'active' : ''}`}
            onClick={toggleFavorite}
          >
            <i className={`fas ${isFavorite ? 'fa-heart' : 'fa-heart-o'}`}></i>
            {isFavorite ? 'Remove' : 'Add to Favorites'}
          </button>
        </div>

        <div className="favorites-toggle">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowFavorites(!showFavorites)}
          >
            <i className="fas fa-list"></i>
            {showFavorites ? 'Hide Favorites' : `Favorites (${favorites.length})`}
          </button>
        </div>

        {showFavorites && (
          <div className="favorites-section fade-in">
            <div className="favorites-title">Favorite Quotes</div>
            {favorites.length === 0 ? (
              <p className="no-favorites">No favorite quotes yet</p>
            ) : (
              <div className="favorites-list">
                {favorites.map((quote, index) => (
                  <div key={index} className="favorite-item">
                    <div>
                      <div className="favorite-text">"{quote.text}"</div>
                      <div className="favorite-author">— {quote.author}</div>
                    </div>
                    <button 
                      className="remove-favorite"
                      onClick={() => removeFavorite(quote)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
