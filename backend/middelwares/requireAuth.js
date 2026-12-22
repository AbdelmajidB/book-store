
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
function requireAuth(req,resp,next){
    const authHeader=req.headers.authorization;
 try{   
   if(!authHeader.startsWith("Bearer")){
      resp.status(401).json("Token manquant !!");
   }
   const token=authHeader.slice(7);
   
    const decoded=jwt.verify(
        token,
        process.env.SECRET,
        {
            algorithms: ["HS256"]
        }
    );
    console.log(decoded);
    req.userName=decoded.username;
    req.role=decoded.role;
   }catch(error){
    resp.status(401).json("token invalide !!!");
   }
   next();
};

export default requireAuth;