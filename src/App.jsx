import React, { useState } from 'react'
import MovieList from './movieList'
import Navbar from './Navbar'
import {movies} from './moviesData';

export default class App extends React.Component{

  constructor(){
    super();
    this.state = {movies : movies, cartCount : 0}
  }

   //Creating an arrow function for addStars which automatically binds to the current instance
    handleAddStars = (movie)=>{
        const{movies} = this.state;
        const movieId = movies.indexOf(movie);
        if(movies[movieId].stars < 5){
            movies[movieId].stars += 0.5
        }

        this.setState({
            movies
        });
        
    }

    // event handler to decrease the star by 0.5
    handleDecStars = (movie)=>{
        const {movies} = this.state;
        const movieId = movies.indexOf(movie);
        if(movies[movieId].stars > 0){
            movies[movieId].stars -= 0.5;
        }

        this.setState({
            movies
        })
    }

     //Toggle Favourite button
    handletoggleFav = (movie) => {
        const {movies} = this.state;
        const movieId = movies.indexOf(movie);
        movies[movieId].fav = !movies[movieId].fav;
        this.setState({
            movies
        })
    }
  
  //Toggle add to cart button
    handletoggleCart = (movie) => {
        let {movies, cartCount} = this.state;
        const movieId = movies.indexOf(movie);
        movies[movieId].isInCart = !movies[movieId].isInCart;
        if(movies[movieId].isInCart){
          cartCount++;
        }
        else{
          cartCount--;
        }

        this.setState({
            movies, cartCount
        })
        
    }

    render(){
      const {movies, cartCount} = this.state;
      return(
        <>
          <Navbar cartCount = {cartCount}/>
          <MovieList movies = {movies}
                  onIncStars = {this.handleAddStars}
                  onDecStars = {this.handleDecStars}
                  onClickFav = {this.handletoggleFav}
                  onClickCart = {this.handletoggleCart}/>
        </>
      )
    }

}
