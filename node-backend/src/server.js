const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../static'));

//routes(to be added)
app.get('/health', (req, res) => {
  res.json({ status: 'Node backend is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Node backend running on port ${PORT}`);
});