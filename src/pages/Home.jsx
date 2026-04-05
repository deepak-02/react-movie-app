import MovieCard from "../components/MovieCard";
import { useState, useEffect, useRef } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {

  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const loadPopularMovies = async () => {
        try{
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
        }catch(error){
            console.error("Error fetching movies:", error);
            setError("Failed to load movies. Please try again later.");
        } finally {
            console.log("Finished fetching movies");
            setLoading(false);
        }
    };

    loadPopularMovies();
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return;
    if(loading) return;

    setLoading(true);
    searchMovies(searchQuery)
    .then(results => {
        setMovies(results);
        setError(null);
    })
    .catch(error => {
        console.error("Error searching movies:", error);
        setError("Failed to search movies. Please try again later.");
    })
    .finally(() => {
        setLoading(false);
    });

  };

  return (
    <div className="home">

        <form onSubmit={onSearch} className="search-form">
            <input  type="text"
             placeholder="Search movies..." 
             className="search-input"
             value={searchQuery}
             onChange={(e)=> setSearchQuery(e.target.value)}
             />
            <button type="submit" className="search-btn">Search</button>
        </form>

{loading ? (
    <div className="loading">Loading movies...</div>
) : error ? (
    <div className="error-message">{error}</div>
) : movies.length === 0 ? (
    <div>No movies found.</div>
) : (
      <div className="movies-grid">
        {movies.map((movie) => (

          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
)   }
    </div>

  );
}

export default Home;