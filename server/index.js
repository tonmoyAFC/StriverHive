require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// ⭐ CORS MUST BE FIRST ⭐
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

// ⭐ Body parser
app.use(express.json());

// ⭐ ROUTES (after CORS)
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/tasks', taskRoutes);
app.use('/users', userRoutes);

// ---------------- CONNECT TO MONGODB ----------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// ---------------- TEST ROUTE ----------------
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ---------------- START SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
