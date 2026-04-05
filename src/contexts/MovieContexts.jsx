import { createContext, useState, useContext, useEffect } from "react";

const movieContext = createContext();

export const UseMovieContext = () => useContext(movieContext);

export const MovieProvider = ({children}) => {

    const [favourites, setFavourites] = useState([]);

    useEffect(() => {
        const storedFavourites = localStorage.getItem("favourites");
        if(storedFavourites){
            setFavourites(JSON.parse(storedFavourites));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites));
    }, [favourites]);

    const addToFavourites = (movie) => {
        setFavourites(prev => [...prev, movie]);
    };

    const removeFromFavourites = (movieId) => {
        setFavourites(prev => prev.filter(movie => movie.id !== movieId));
    };

    const isFavourite = (movieId) => {
        return favourites.some(movie => movie.id === movieId);
    };

    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    };

    return <movieContext.Provider value={value}>
        {children}
    </movieContext.Provider>
};