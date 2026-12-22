import { Link } from "react-router-dom";

function ErrorPage(){
    return (
        <>
           <h2>Page not Found</h2>
           <Link to={"/"}>La page d'accueil</Link>
        </>
    )
}

export default ErrorPage;