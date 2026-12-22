import BooksPage from "../pages/BooksPage";
import api from "./api";


export async function getBooks(){
    try{
            const jwtToken=localStorage.getItem("jwtToken");
            const resp=await api.get("/api/books",{
                headers:{"Authorization":`Bearer ${jwtToken}`}
            });
            return resp.data;
        }catch(e){
            console.log(e);
        }
}
export async function deleteBook(id){
    try{
        const jwtToken=localStorage.getItem("jwtToken");
        const resp=await api.delete(`/api/books/${id}`,{
            headers:{"Authorization":`Bearer ${jwtToken}`}
        });
        return resp.data;
    }catch(e){
        console.log(e);
    }           
}