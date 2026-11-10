const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables from .env file in backend root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const Task = require('../models/Task');

const sampleTasks = [
  {
    text: 'Complete project presentation slides',
    priority: 'high',
    completed: false,
    order: 0,
  },
  {
    text: 'Review pull requests from the team',
    priority: 'high',
    completed: true,
    order: 1,
  },
  {
    text: 'Plan weekly sprint and backlog refinement',
    priority: 'medium',
    completed: false,
    order: 2,
  },
  {
    text: 'Update npm dependencies and test suites',
    priority: 'medium',
    completed: true,
    order: 3,
  },
  {
    text: 'Organize desktop workspace and cleanup notes',
    priority: 'low',
    completed: false,
    order: 4,
  },
];

const seedDatabase = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp';

  try {
    console.log(`[Seed] Connecting to MongoDB: ${mongoURI}`);
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('[Seed] Database connected successfully.');

    // Clear existing tasks
    const deleteResult = await Task.deleteMany({});
    console.log(`[Seed] Cleared ${deleteResult.deletedCount} existing task(s).`);

    // Insert sample tasks
    const createdTasks = await Task.insertMany(sampleTasks);
    console.log(`[Seed] Successfully inserted ${createdTasks.length} sample tasks:`);
    createdTasks.forEach((task, idx) => {
      console.log(
        `  ${idx + 1}. [${task.priority.toUpperCase()}] [${task.completed ? 'COMPLETED' : 'PENDING'}] ${task.text} (order: ${task.order})`
      );
    });

    console.log('[Seed] Database seeding completed successfully!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error] Failed to seed database: ${error.message}`);
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    process.exit(1);
  }
};

seedDatabase();
