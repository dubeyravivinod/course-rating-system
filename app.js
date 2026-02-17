const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Import and use the course routes
const courseRoutes = require('./routes/courseRoutes');
app.use('/api', courseRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Course Rating System API!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(`Error starting server on port ${PORT}:`, err);
  } else {
    console.log(`Server is running on port ${PORT}`);
  }
});
