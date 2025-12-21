const mongoose=require('mongoose');
const dotenv=require("dotenv").config();

const connectDB = async () => {
    try {
      await mongoose.connect(process.env.MONGO_URL);
      console.log('Connected to MongoDB');
    } catch (error) {
      console.error('MongoDB connection error:', error.message);
      process.exit(1); // Stop server if DB not connected
    }
  };

  mongoose.set('debug', true);
  
module.exports=connectDB;