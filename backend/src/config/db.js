const mongoose = require('mongoose');

/**
 * Connect to MongoDB with graceful error handling and clear event logging
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp';

  // Monitor connection lifecycle events
  mongoose.connection.on('connected', () => {
    console.log(`[Database] MongoDB Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[Database Error] MongoDB connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[Database Warn] MongoDB disconnected. Waiting for connection...');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('[Database] MongoDB reconnected successfully.');
  });

  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
  } catch (error) {
    console.error(`[Database Error] Failed to connect to MongoDB at ${mongoURI}`);
    console.error(`[Database Error] Reason: ${error.message}`);
    console.error('[Database Error] Ensure MongoDB is installed and running (e.g. run "mongod" or start the Windows MongoDB service).');
  }
};

module.exports = connectDB;
