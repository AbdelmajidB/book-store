import { NavLink } from "react-router-dom";

export default function NavBar() {

   return (
        <nav>   
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/books">Books</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
                {localStorage.getItem("jwtToken") ? (
                    <li><button onClick={() => localStorage.removeItem("jwtToken")}>Logout</button></li>
                ) : (
                    <li><NavLink to="/login">Login</NavLink></li>
                )}

            </ul>
        </nav>
    )

}