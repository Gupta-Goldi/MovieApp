import React from "react";
import MovieCard from "./movieCard";

function MovieList (props)
{
    const {movies, onIncStars, onDecStars, onClickFav, onClickCart} =  props;
      
    return(
        <div className="main">
            {movies.map((movie,index) => (
            <MovieCard movies = {movie}
                        key = {index}
                        onIncStars = {onIncStars}
                        onDecStars = {onDecStars}
                        onClickFav = {onClickFav}
                        onClickCart = {onClickCart}
                        />

        ))}              
        </div>
    )
}

export default MovieList;
