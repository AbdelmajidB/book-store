import User from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'
dotenv.config();

export async  function register(req,resp){
   const user=req.body;
    const salt=await bcrypt.genSalt();
    user.password= await bcrypt.hash(user.password,salt);
    await User.create(user);
   resp.status(201).json("User bien enregistré")
}

export async function login(req,resp){
    //récupérer username et mot de passe envoyé dans la requête
    const {userName,password}=req.body;
    //vérifier si on a utilisateur qui possède le usenrame
    const user=await User.findOne({userName:userName});
    if(!user){
        resp.status(401).json("Nom d'uitlisateur ou mot de passe incorrect !!");
    }
    //vérifier le mot de passe
   const res= await bcrypt.compare(password,user.password);
   if(!res){
    resp.status(401).json("Nom d'uitlisateur ou mot de passe incorrect !!");
   }
   //gérérer le token jwt signé
   const token=await jwt.sign({"username":userName,"role":user.role},process.env.SECRET,{algorithm: 'HS256',expiresIn :'1h'});
   //envoyer le token jwt vers le client
   resp.json(token);

}