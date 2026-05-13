import mongoose from 'mongoose';

const MONGO_URI = 'mongodb+srv://Admin:Ankur.1412@backend.hdimrsc.mongodb.net/goanywhere?retryWrites=true&w=majority';

export async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ MongoDB connected');
  } catch (err: any) {
    console.warn('⚠️  MongoDB unavailable — running with in-memory fallback:', err.message);
    // Do NOT exit — app still works with in-memory data store
  }
}
