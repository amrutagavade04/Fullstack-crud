import { Link } from "react-router-dom"

const Navbar = ()=>{
    return(
        <>
        <ul>
           <Link to={'/add'}> <li >Add</li></Link>
        </ul>
        </>
    )
}
export default Navbar