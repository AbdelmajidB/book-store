import Category from "../models/Category.js";

export async function getAllCategories(req,resp) {
    const categories=await Category.find();
  resp.json(categories);
}

export async function addCategory(req,resp) {
    const category=req.body;
     await Category.create(category);
    resp.status(201).json("Catégorie bien ajoutée");
}