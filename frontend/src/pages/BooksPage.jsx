import { useEffect, useState } from 'react';
import {Link, useNavigate} from 'react-router-dom'
import api from '../services/api';
import BookItem from '../components/BookItem';
import { deleteBook, getBooks } from '../services/bookService';

function BooksPage(){
   const [books,setBooks]=useState([]);
   const navigate = useNavigate();
    const jwtToken = localStorage.getItem("jwtToken");
    if(!jwtToken) {
        navigate('/login');
    }

    useEffect(()=>{
       loadBooks();
    },[]);
   async function loadBooks(){
    const data=await getBooks();
        setBooks(data);
    }
    function handleDeleteBook(bookId){
        deleteBook(bookId);
        setBooks(books.filter(b=>b._id!==bookId));
    }
    return (
        <>
          <h2>Ceci c'est la page des livres</h2>
          <Link to={"/"}>La page d'accueil</Link>
          {books.map(b=>(
              <BookItem key={b._id} book={b} onDelete={handleDeleteBook} />
          ) )}
        </>
    )
}
export default BooksPage;