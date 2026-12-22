import express from 'express';
import { getAllBooks,getBookById,deleteBook,addBook } from '../controllers/book_controller.js';
import requireAuth from '../middelwares/requireAuth.js';
const router=express.Router();

router.route("/").get(requireAuth,getAllBooks).post(requireAuth,addBook);
router.route("/:id").get(requireAuth,getBookById).delete(requireAuth,deleteBook);


export default router;
