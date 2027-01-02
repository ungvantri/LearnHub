import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
    if(process.env.MONGO_URI !== undefined) {
        await mongoose.connect(process.env.MONGO_URI);
    }
};