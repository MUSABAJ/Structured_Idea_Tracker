import mongoose from 'mongoose';
import { config } from './environments.ts';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.mongoose.url);
        console.log(`MongoDB Connected Succesfully! Host:${conn.connection.host}`)
    } catch (error:any) {
        console.error(`Database connection failed ${error.message}`)
    }
}

