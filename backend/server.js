const path = require('path');
const dotenv = require('dotenv');

// Load environment variables before any other modules
dotenv.config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');

const connectDB = require('./src/config/db');
const taskRoutes = require('./src/routes/taskRoutes');
const notFound = require('./src/middleware/notFound');
const errorHandler = require('./src/middleware/errorHandler');

// Initialize express app
const app = express();

// ----------------------------------------------------
// Security & Utility Middlewares
// ----------------------------------------------------
app.use(helmet());

// Configure CORS - allowed only for CLIENT_URL
const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, Postman) or matching CLIENT_URL
    if (!origin || origin === clientUrl) {
      callback(null, true);
    } else {
      callback(new Error(`CORS policy violation: origin ${origin} is not allowed.`));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));

// HTTP Request Logger
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ----------------------------------------------------
// Base Health Check
// ----------------------------------------------------
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// ----------------------------------------------------
// API Routes
// ----------------------------------------------------
app.use('/api/tasks', taskRoutes);

// ----------------------------------------------------
// Error Handling Middlewares
// ----------------------------------------------------
app.use(notFound);
app.use(errorHandler);

// ----------------------------------------------------
// Server Listen & Process Management
// ----------------------------------------------------
const PORT = process.env.PORT || 5000;
let server;

// Start server only when run directly
if (require.main === module) {
  connectDB();
  server = app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 Task API Server running in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`📡 Listening on: http://localhost:${PORT}`);
    console.log(`🔒 Allowed CORS Client: ${clientUrl}`);
    console.log(`===============================================`);
  });
}

// Handle unhandled Promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`[Process Error] Unhandled Rejection: ${err.message}`);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error(`[Process Error] Uncaught Exception: ${err.message}`);
  process.exit(1);
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  console.log(`\n[Process] ${signal} signal received. Closing HTTP server and database connection...`);
  if (server) {
    server.close(async () => {
      console.log('[Process] HTTP server closed.');
      try {
        await mongoose.connection.close();
        console.log('[Process] MongoDB connection closed.');
        process.exit(0);
      } catch (dbErr) {
        console.error('[Process Error] Error while closing MongoDB connection:', dbErr.message);
        process.exit(1);
      }
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

module.exports = app;
