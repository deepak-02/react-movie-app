import React, { useEffect } from 'react';
import '../css/MovieModal.css';

function MovieModal({ movie, onClose }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  if (!movie) return null;

  const fallbackImage = "https://placehold.co/500x750/081c15/52b788?text=No+Poster+Available";
  const imageUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : fallbackImage;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close-btn" onClick={onClose}>
          &times;
        </button>
        
        <div className="modal-poster">
          <img 
            src={imageUrl} 
            alt={movie.title} 
            onError={(e) => {
              e.target.src = fallbackImage;
              e.target.onerror = null;
            }}
          />
        </div>
        
        <div className="modal-details">
          <h2>{movie.title}</h2>
          
          <div className="modal-meta">
            <span>{movie.release_date?.split("-")[0] || 'Unknown Year'}</span>
            <div className="modal-rating">
              ★ {movie.vote_average?.toFixed(1) || 'N/A'}
            </div>
            {movie.adult && <span style={{color: 'var(--accent-tertiary)'}}>Adult</span>}
          </div>
          
          <div className="modal-overview">
            <p>{movie.overview || 'No description available for this movie.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
