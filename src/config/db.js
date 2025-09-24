import mongoose from 'mongoose';

const MONGO_URI = process.env.REACT_APP_MONGO_URI || 'mongodb://127.0.0.1:27017/typro';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error('MongoDB Connection Error:', error);
        throw error;
    }
};

export default connectDB;
