import "../css/Favourites.css";
import { UseMovieContext } from "../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";

function Favourites() {
    const { favourites } = UseMovieContext();

    if (favourites && favourites.length > 0) {
        return (
            <div className="favourites">
                <h2>Your Favourites</h2>
                <p>You have {favourites.length} favourite {favourites.length === 1 ? "movie" : "movies"}.</p>
                <div className="movies-grid">
                    {favourites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        );
    }
    return (
        <div className="favourites-empty">
            <h2>Your favourites list is empty.</h2>
            <p>Start adding movies to your favourites to see them here!</p>
        </div>
    );
}

export default Favourites;