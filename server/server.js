const dotenv = require('dotenv');
dotenv.config({path: './.env'});
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

db.connect()
  .then(() => {
    console.log('DB connected successfully');
  })
  .catch((err) => {
    console.error('DB connection error:', err);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});