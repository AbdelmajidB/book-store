import { getAllCategories,addCategory } from "../controllers/category_controller.js";
import express from "express";

const router=express.Router();

router.route("/").get(getAllCategories).post(addCategory);


export default router;

