import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function LoginPage(){
   const [email,setEmail]=useState("");
   const [password,setPassword]=useState("");
   const navigate=useNavigate();
  async function handleForm(event){
    event.preventDefault();
    try{
       const resp= await api.post("/auth/login",{"userName":email,"password":password});
       localStorage.setItem("jwtToken",resp.data);
       navigate("/");
    }catch(error){
      console.log(error);
    }
  }
    return (
          <>
           <form onSubmit={handleForm}>
               <label htmlFor="">Nom d'utilisateur :</label>
               <input type="email" onChange={e=>setEmail(e.target.value)}/>
               <br />
               <label htmlFor="">Mot de passe :</label>
               <input type="password" onChange={e=>setPassword(e.target.value)}/>
               <input type="submit" value={"Se conecter"} />
           </form>
          <Link to={"/"}>La page d'accueil</Link>
          </>
    );
}
export default LoginPage;