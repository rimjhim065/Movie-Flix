import { Component } from "react";
import styled from "styled-components";


const Nav=styled.div
`width:100%;
  height:60px;
  background-color:lightskyblue;
  display:flex;
  justify-content: space-around;
`;
const Title=styled.div
`  font-size: 30px;
    color: #fff;
    font-weight: 600;
    font-family: 'Montserrat', 'sans-serif';
    text-transform: uppercase;
    margin-left: 20px;
     &:hover{color:#0f0}`;
  const CartCantainer=styled.div
  ` position: relative;
    cursor: pointer;`;
  const CartImg=styled.img
  ` height: 48px;
    margin-right: 20px;`;
  const CartCount=styled.div
  `background:${(props)=> props.color};
    border-radius: 50%;
    padding: 4px 8px;
    position:absolute;
    right: 10px;
    top: -5px;
    font-size: 12px;
    visibility:${(props)=>props.show?"visible":"hidden"}`;
    
class Navbar extends Component {
    render() {
      // console.log("Navbar ",this.props);
      const {cartCount}=this.props;
        return (
            <>
                <Nav>
                    <Title>Movie Flix</Title>
                    <CartCantainer>
                        <CartImg alt="Cart Icon" 
                       src="https://cdn-icons-png.flaticon.com/128/3144/3144456.png"/>
                        <CartCount color="red" show={true}>{cartCount}</CartCount>
                    </CartCantainer>
                </Nav>

            </>
        )
    }
}
export default Navbar;

const styles = {
    cartIcon: {
    height: 48,
    marginRight: 20,
  },
  nav: {
    height: 70,
    background: "#4267b2",
    display: "flex",
    justifyContent: "space-between" ,
    alignItems: "center",
    position: "relative",
  },
  title:{
    fontSize: 30,
    color: "#fff",
    fontWeight: 600,
    fontFamily: '"Montserrat", sans-serif',
    textTransform: "uppercase",
    marginLeft: 20
  },
  
  cartIconContainer: {
    position: "relative",
    cursor: "pointer",
  },
  cartCount: {
    background: "orange",
    borderRadius: "50%",
    padding: "4px 8px",
    position: "absolute",
    right: 10,
    top: -5,
    fontSize: 12,
  },
}

//index.css have global scope but styled component have local scope
//styled component is css in javascript
//styled component is the library and we need to install it.
//in styled component --no class based component clashes