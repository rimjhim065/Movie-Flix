import { Component } from "react";

class MovieCard extends Component {
    render() {
        //inside render function before return
        //we can destructure the object to fetch
        //the properties of an object.line----74
        console.log(this.props);
        const { title, plot, price, rating, star, fav, isInCart } = this.props.movies;
        console.log(this.props.movies);
        //  console.log(this.props.movies.star);
        const { addStars, decStars, toggleFav, toggleCart } = this.props;
        //  const{movies:data}=this.props;
        //  console.log(data);
        //  console.log(star);
        console.log(isInCart);
        return (
            // <h1>Movie Card</h1>
            <div className="main">
                <div className="movie-card">
                    <div className="left">
                        <img src="https://i.ebayimg.com/images/g/wy8AAOSwGMFcv5s2/s-l1600.webp" />
                    </div>
                    <div className="right">
                        <div className="title">
                            {title}

                        </div>
                        <div className="plot">
                            {plot}
                        </div>
                        <div className="price">Rs
                            {price}

                        </div>
                        <div className="footer">
                            <div className="rating">
                                {rating}

                            </div>
                            <div className="star-dis">
                                <img src="https://cdn-icons-png.flaticon.com/128/43/43625.png" alt="decrease" className="str-btn"
                                    onClick={() => { decStars(this.props.movies) }} />
                                <img src="https://cdn-icons-png.flaticon.com/128/1828/1828884.png" alt="Star" className="stars" />
                                <img src="https://cdn-icons-png.flaticon.com/128/3524/3524388.png" alt="increase" className="str-btn"
                                    onClick={() => { addStars(this.props.movies) }} />
                                <span className="starCount">{star}</span>
                            </div>

                            {fav ?
                                <button className="unfavourite-btn" onClick={() => { toggleFav(this.props.movies) }}>Un-Favourite</button>
                                : <button className="favourite-btn" onClick={() => { toggleFav(this.props.movies) }}>Favourite</button>}


                            {isInCart ? <button className="unfavourite-btn" onClick={() => toggleCart(this.props.movies) }>Remove from Cart</button>
                                : <button className="cart-btn" onClick={() =>  toggleCart(this.props.movies) }>Add to Cart</button>
                            }

                        </div>
                    </div>

                </div>
            </div>
        )

    }

}

export default MovieCard;

//agar hum log arrow function ka use karte hai vo apne owner object ka reference inbuilt
// le leta hai.
//agar normal function ka use karte hai toh usmei constructor function ke andar bind karna
///ki jarurat padti hai kyuki constuctor method ke ander object hota hai jo bind method
//se uss object ko jodta hai.


//what is state in react?

//It is a built-in object
//State create inside the class in a constructor function.
//inside render function before return
//we can destructure the object to fetch
//the properties of an object.

//if we want to create a function for eventhandling it should be create inside class before render function.

//u can update the state without re-rendering the UI with the help of setstate.
//setstate() update the state and re-render the component.

//setstate() is asynchronous in nature.
//asynchronous in nature means when return time of the object is not fixed.
//what happen in form1 of setstate?
//multiple call are batch together to form single call is called batching.
//and which call is considered---only last call is considered

//what happen in form2 of setstate?
//all calls are considered


//props
//props are just like argument in function
//we can pass props only from parent to children.


