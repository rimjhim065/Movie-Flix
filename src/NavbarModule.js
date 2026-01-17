import { Component } from "react";
import style from "./navbar.module.css";


    
class Navbar extends Component {
    render() {
        return (
            <>
                <div className={style.nav}>
                    <div className={style.title}>Movie Flix</div>
                    <div className={style.cartContaner}>
                        <img 
                        className={style.cartImg}
                        alt="Cart Icon" 
                       src="https://cdn-icons-png.flaticon.com/128/3144/3144456.png"/>
                        <span className={style.cartCount}>3</span>
                    </div>
                </div>

            </>
        )
    }
}
export default Navbar;




//index.css have global scope but styled component have local scope
//styled component is css in javascript
//styled component is the library and we need to install it.
//in styled component --no class based component clashes