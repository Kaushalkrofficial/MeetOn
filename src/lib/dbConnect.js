import mongoose from "mongoose";

const MONGOOSE_URI = process.env.MONGOOSE_URI;

if (!MONGOOSE_URI) {
    throw new Error('Please define MONGOOSE_URI in your environmen variable for database connection');
}

let cached = globalThis.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {

        const object = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 5000
        }
        //create a new connection and return promise and store in the cache object
        cached.promise = mongoose.connect(MONGOOSE_URI, object).then((mongoose) => {
            return mongoose;
        })
    }
    try {
        cached.conn = await cached.promise;
    } catch (error) {
        cached.promise = null
        throw error;
    }

    return cached.conn;

}

export default dbConnect;