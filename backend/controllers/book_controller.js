import Book from '../models/Book.js';

export async function getAllBooks(req,resp){
    const books=await Book.find().populate("category");
  resp.json(books);
}
export async function getBookById(req,resp){
  //récupérer l'id depuis les paramètres de la requête
    const id=req.params.id;
    //chercher le livre par id
    const book=await Book.findById(id);
    //envoyer le livre sous format json
    if(book){
       resp.json(book);
    }else{
        resp.status(404).json("Livre introuvable !!!");
    }
}

export async function addBook(req,resp){
     const book=req.body;
     await Book.create(book);
    resp.status(201).json("Livre bien ajouté");
}
export async function deleteBook(req,resp){
    const id=req.params.id;
    await Book.findByIdAndDelete(id);
    resp.json("Livre bien supprimée !!");
}