// 1. Load environment variables FIRST
const dotenv = require('dotenv');
dotenv.config();

// 2. Now import everything else exactly once
const express = require('express');
const connectDB = require('./config/db');

// 3. Connect to MongoDB Database
connectDB();

const app = express();

// Body Parser Middleware
app.use(express.json());

// Base Route
app.get('/', (req, res) => {
  res.send('School Library Management API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});

// Import Route Files
const authorRoutes = require('./routes/authorRoutes');

// Mount Routes
app.use('/authors', authorRoutes);