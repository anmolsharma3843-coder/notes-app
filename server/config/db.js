import mongoose from "mongoose";
export const connectdb=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/Notes")
        console.log("connect to database successfully");
    } catch (error) {
        console.log(`Error is ${error}`)
        process.exit(1)
    }
}