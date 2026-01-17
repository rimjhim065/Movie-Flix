import index from "./index.css";
import {Component} from "react";
import MovieCard from "./Moviecard";
import {movies} from "./movieData";

class MovieList extends Component{
render(){
        // const{title,plot,price,rating,stars,fav,cart,poster}=this.state.movies;
        const {movies,addStars,decStars,toggleFav,toggleCart}=this.props;
        console.log(this.props);
        return(
          
           <>
           {movies.map((movie) =>  <MovieCard movies={movie} addStars={addStars}
                                                             decStars={decStars}
                                                             toggleFav={toggleFav}
                                                             toggleCart={toggleCart}
                                                             key={movie.id}/>)}
          {/* <MovieCard title={title}
                     plot={plot}
                     price={price}
                     rating={rating}
                     stars={stars}
                     fav={fav}
                     cart={cart}/>
          
           */}
           
           </>
           //so we can pass everything as props like string ,numbers as well 
           //as object.
        )
    }
}

export default MovieList;




