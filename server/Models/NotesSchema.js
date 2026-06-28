import mongoose from "mongoose";

const notesSchema=new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        required:true
    },
    description:{
        type:String,
        trim:true,
        required:true
    },
    color:{
        type:String,
        trim:true,
        default:"#ffffff"
    }
})

export const Notes=mongoose.model('items', notesSchema);