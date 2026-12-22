import { Link } from "react-router-dom";

function ContactPage(){
    return (
        <>
        <h2>
            Ceci c'est la page contact
        </h2>
        <Link to={"/"}>La page d'accueil</Link>
        
        </>
    );
}

export default ContactPage;