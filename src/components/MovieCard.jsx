import { useState } from "react";
import "../css/MovieCard.css";
import { UseMovieContext } from "../contexts/MovieContexts";
import MovieModal from "./MovieModal";

function MovieCard({movie}) {

    const { addToFavourites, removeFromFavourites, isFavourite } = UseMovieContext();
    const [showModal, setShowModal] = useState(false);

    function onLike(e) {
        e.preventDefault();
        e.stopPropagation(); // Prevent opening modal when clicking favourite
        if(isFavourite(movie.id)){
            removeFromFavourites(movie.id);
        } else {
            addToFavourites(movie);
        }
    }

    const fallbackImage = "https://placehold.co/500x750/081c15/52b788?text=No+Poster+Available";
    const imageUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : fallbackImage;

    return(
        <>
        <div className="movie-card" onClick={() => setShowModal(true)}>
            <div className="movie-poster">
                <img 
                  src={imageUrl} 
                  alt={movie.title}
                  onError={(e) => {
                    e.target.src = fallbackImage;
                    e.target.onerror = null;
                  }}
                />
            </div>

            <div className="movie-title">
                <h2>{movie.title}</h2>
            </div>

            <div className="movie-overlay">
                <button className={`favourite-btn ${isFavourite(movie.id) ? "active" :""}`} onClick={onLike}>
                    {isFavourite(movie.id) ? "❤️" : "🤍"}
                </button>
                <div className="movie-rating">
                    ★ {movie.vote_average?.toFixed(1) || 'N/A'}
                </div>
            </div>
            
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <div className="movie-meta">
                    <span>{movie.release_date?.split("-")[0]}</span>
                </div>
                <p className="movie-overview">{movie.overview}</p>
            </div>
            
        </div>
        {showModal && <MovieModal movie={movie} onClose={() => setShowModal(false)} />}
        </>
    )
}
export default MovieCard;