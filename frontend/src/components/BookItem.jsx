import { deleteBook } from "../services/bookService"

export default function BookItem({book, onDelete}){
          return (
        <div>
            <h3>Titre : {book.title}</h3>
            <p>Auteur :{book.author}</p>
            <p>Prix : {book.price}</p>
            <button onClick={() => onDelete(book._id)}>Supprimer</button>
        </div>
    )
}

