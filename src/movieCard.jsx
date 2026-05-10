import React from "react";

function MovieCard (props){
    //Destructing the state object in render function
    const {movies, onIncStars, onDecStars, onClickFav, onClickCart} = props;
    const {title, plot, poster, price, rating, stars, fav, isInCart} =  props.movies;
    
    return(
        //Movie Card
        <div className="movie-card">

            {/**Left section of Movie Card */}
            <div className="left">
                <img alt="poster" src={poster} />
            </div>
            
            {/**Right section Movie Card */}
            <div className="right">
                <div className="title">{title}</div>
                <div className="plot">{plot}</div>
                <div className="price">Rs. {price}</div>

                <div className="footer">
                    <div className="rating">{rating}</div>
                    <div className="star-dis">
                        <img alt="Decrease" 
                        src="https://cdn-icons-png.flaticon.com/128/10263/10263961.png"
                        className="str-btn"
                        onClick ={()=> onDecStars(movies)}
                        />

                        <img alt="star" 
                        src="https://cdn-icons-png.flaticon.com/128/1828/1828884.png" 
                        className="stars"/>

                        <img className="str-btn"
                        alt="increase"
                        src="https://cdn-icons-png.flaticon.com/128/9596/9596156.png"
                        onClick = {()=> onIncStars(movies)}/>

                        <span>{stars}</span>

                    </div>

                    {/**Favourite and add to cart buttons */}
                    <button className={fav? "Unfavourite-btn" : "favourite-btn"} onClick={()=> onClickFav(movies)}>{fav? "Unfavourite" : "favourite"} </button>
                    
                    <button className={isInCart?"remove-cart": "cart-btn"} onClick={()=> onClickCart(movies)}>{isInCart ? "Remove from Cart" : "Add to Cart"}</button>
                    
                </div>
            </div>

        </div>
    )
}

export default MovieCard;