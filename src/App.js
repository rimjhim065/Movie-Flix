// import MovieList from "./MovieList";

import MovieList from "./MovieList";
import Student from "./Student";
import Navbar from "./Navbar";
import HeadingOne from "./headingOne";
import HeadingTwo from "./headingTwo";
import "./index1.css";
import Navbar1 from "./NavbarModule";
import {Component} from "react";
import { movies } from "./movieData";



class App extends Component {
   constructor(){
        //State create inside the class in a constructor function.---line 7 to 12
        super()
        this.state={
            movies :movies,
            cartCount:0
        //state is use to store values,data
        //super---parent component ka data ko access karne ka tareka hota 
        //super(props)
        //constructor kyu likhte hai---ek functtion hai jo class component ko
        //jismei hum state ko create karte hai ya initial karte hai
        }
    }
     //this.state is the built in object---line6
        
    //    this.addStars=this.addStars.bind(this)
    //---line--16--here we are binding globally inside the constructor function.
    //    this.decStars=this.decStars.bind(this);
    //    console.log("this:",this);
    
    // form1
    // decStars(){
    //     if(this.state.stars<=0){
    //         return;
    //     }
    

        
    //     this.setState({
    //       stars:this.state.stars-0.5  
    //     })
    // }
    //form2----line 34
    // handleCart=()=>{
    //     this.setState({
    //         cart:!this.state.cart
    //     })
    // }
    // handleFav=()=>{
    //         this.setState({
                
    //         fav:!this.state.fav
    //         })
    //     }
    // decStars=()=>{
    //     if(this.state.stars<=0){
    //        return;
    //     }
    //     this.setState((prevState)=>({
    //     stars:prevState.stars-0.5
    //     }))
        //   this.setState((prevState)=>({
        // stars:prevState.stars-0.5
        // }))
        //   this.setState((prevState)=>({
        // stars:prevState.stars-0.5
        // }))
        //   this.setState((prevState)=>({
        // stars:prevState.stars-0.5
        // }))
    //  }

    //form 1---line-45
    // addStars=()=>{
    //  this.setState({
    //     stars:this.state.stars+0.5
    // })
    // }
    //now when to use which form
    //when there is a dependency of previous state then we use form 2 otherwise use form1.
    
    //if we are using arrow function we don't need to bind----line 52
    //form2---line-50
//     addStars=()=>{
//  if(this.state.stars>=5){
//             return;
//         }
//   this.setState((prevState) => ({

//     stars: prevState.stars + 0.5

//   }));
// }
    // addStars=()=>{
    //     if(this.state.stars>=5){
    //          return;
    //     }
    //  this.setState({
    //     stars:this.state.stars+0.5
    // },()=>console.log("this.state.stars_inside:" ,this.state.stars))
    //  console.log("this.state.stars:" ,this.state.stars);

    //  this.setState({
    //     stars:this.state.stars+0.5
    // })
    // this.setState({
    //     stars:this.state.stars+0.5
    // })
    // this.setState({
    //     stars:this.state.stars+0.5
    // })
    // this.setState({
    //     stars:this.state.stars+0.5
    // })
     
    // }
   handleIncStars=(movie)=>{
    console.log("movie" ,movie);
    const{movies}=this.state;
    const mid=movies.indexOf(movie);
    console.log("mid", mid);
    if(movies[mid].star>=5){
      return;
    }
    movies[mid].star+=0.5;

    this.setState({
     movies:movies
    })
    
    }
    handleDecStars=(movie)=>{
      const{movies}=this.state;
      const mid=movies.indexOf(movie);
      if(movies[mid].star<=0){
        return;
      }
      movies[mid].star-=0.5;
      this.setState({
        movies:movies
      })

    }
   handleToggleFav=(movie)=>{
    const{movies}=this.state;
    const mid=movies.indexOf(movie);
    movies[mid].fav=!movies[mid].fav;
    this.setState({
        movies:movies
      })

   }
   handleToggleCart=(movie)=>{
    let{movies,cartCount}=this.state;
    const mid=movies.indexOf(movie);
    movies[mid].isInCart=!movies[mid].isInCart;
    if(movies[mid].isInCart){
      cartCount=cartCount+1;
    }
    else{
      cartCount=cartCount-1;
    }
    this.setState({
      movies:movies,
      cartCount
    })
    console.log("cartCount", cartCount);
   }
  

    
    // addStars=()=>{
    //     console.log("Stars are added");
    // }
  render(){
   const {movies,cartCount}=this.state;
   return (
    <>
    {/* <h1>Movie App</h1>
    <MovieList/> */}
    {/* <Student name="Rimjhim" marks={80}/>
    <Student name="khushi" marks={85}/>
    <Student name="anmol" marks={90}/> */}
    <Navbar cartCount={cartCount}/>
    <MovieList movies={movies}
               addStars={this.handleIncStars}
               decStars={this.handleDecStars}
               toggleFav={this.handleToggleFav}
               toggleCart={this.handleToggleCart}/>
     {/* <HeadingOne/>
     <HeadingTwo/> */}
    </> 
  );
  }
  
}
// Student.defaultProps={
//   name:"student",
//   marks:"NA"
// }
export default App;
