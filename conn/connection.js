const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.Mongo_URI}`);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log(error);
    }
};
connectDB();