import mongoose from "mongoose";

const catSchema=new mongoose.Schema({
    name:String
});

const Category=mongoose.model("Category",catSchema);

export default Category;