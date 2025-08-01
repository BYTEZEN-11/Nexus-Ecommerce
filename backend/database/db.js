require('dotenv').config()
const mongoose=require("mongoose")

exports.connectToDB=async()=>{
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not set. Define it in backend/.env before starting the server.');
        }
        await mongoose.connect(process.env.MONGO_URI)
        console.log('connected to DB');
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}
