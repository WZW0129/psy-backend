// backend/db.js
import mongoose from 'mongoose';

const URI = 'mongodb+srv://2994023262_db_user:01290528@cluster0.fuggtcl.mongodb.net/psydb?retryWrites=true&w=majority&appName=Cluster0';

export async function connectDB() {
  try {
    await mongoose.connect(URI);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB error', err);
    process.exit(1);
  }
}