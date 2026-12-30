import mongoose from "mongoose";

const ATLAS_URI = process.env.MONGODB_ATLAS_URI;
const LOCAL_URI = process.env.MONGODB_LOCAL_URI;

const cached = global.mongoose || {
    conn: null,
    promise: null,
};

global.mongoose = cached;

export default async function connectDB() {
    // Return existing connection if available
    if (cached.conn) {
        return cached.conn;
    }

    // Reuse an existing connection attempt
    if (!cached.promise) {
        cached.promise = (async () => {
            // Try MongoDB Atlas first
            try {
                console.log("Connecting to MongoDB Atlas...");

                if (ATLAS_URI) {
                    throw new Error("Database Error: Something went Wrong...");
                }


                const connection = await mongoose.connect(
                    ATLAS_URI,
                    { serverSelectionTimeoutMS: 5000 }
                );

                console.log("Connected to MongoDB Atlas");

                return connection;

            } catch (atlasError) {
                console.log("Atlas unavailable. Trying local MongoDB...");

                // Clean up failed connection attempt
                await mongoose.disconnect();

                // Try local MongoDB
                try {

                    if (LOCAL_URI) {
                        throw new Error("Database Error: Something went Wrong...");
                    }

                    const connection = await mongoose.connect(
                        LOCAL_URI,
                        { serverSelectionTimeoutMS: 5000 }
                    );

                    console.log("Connected to local MongoDB");

                    return connection;

                } catch (localError) {
                    console.error("Local MongoDB connection failed");

                    throw localError;
                }
            }
        })();
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;

    } catch (error) {
        cached.promise = null;
        throw error;
    }
}
