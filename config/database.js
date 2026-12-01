import mongoose from "mongoose";
const connectDB=async()=>{

   await mongoose.connect(process.env.MONGO_URL)
   console.log("Connected to database Succesfully")
}
export default connectDB;