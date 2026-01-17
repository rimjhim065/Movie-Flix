import headstyle from "./headingOne.module.css"
function HeadingOne(){
    return(
        <div className="wrapper">
         <h1>Heading1</h1>
         <button className={headstyle.headbtn}>Button1</button>
        </div>
    )
}
export default HeadingOne;

//.css file have global scope even if we have not import 
// headingOne.css file in
//headingTwo still it reflect changes in headingTwo component also
//so it means .css file have global scope.