import mongoose from "mongoose";

const bookSchema=new mongoose.Schema(
    {
        title:{type:String,required:true},
        author:{type:String,required:true},
        price:{type:Number,required:true},
        published_date:{type:Date,default:Date.now},
        category:{type:mongoose.Schema.Types.ObjectId,
                  ref:"Category",
                  required:true
        }
    }
    
);
const Book=mongoose.model("Book",bookSchema);
export default Book;