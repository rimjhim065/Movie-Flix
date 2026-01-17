import {Component} from "react"
//Class Component
// class Student extends Component{
//     render(){
//         console.log(this.props);
//         const {name,marks}=this.props;
//         return(
//             <>
//             <h1>Hello {name}</h1>
//             <h2>You have secured {marks}%</h2>
//             </>
//         )
//     }

// }
//functional component
function Student(props){
    console.log(props);
    const {name,marks}=props
    return(
             <>
             <h1>Hello {name}</h1>
             <h2>You have secured {marks}%</h2>
             </>
    )
}

export default Student;

//props can only be pass but not modified