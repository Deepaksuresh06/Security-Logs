const dotenv = require('dotenv');
dotenv.config({path: './.env'});
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();

const logRoutes = require('./routes/logRoutes');
const threatRoutes = require('./routes/threatRoute');
const dashboardRoutes = require('./routes/dashboardRoutes');

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/logs', logRoutes);
app.use('/api/threats', threatRoutes);
app.use('/api/dashboard', dashboardRoutes);

connectDB()
  .then(() => {
    console.log('DB connected successfully');
  })
  .catch((err) => {
    console.error('DB connection error:', err);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});