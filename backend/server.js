const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// TEST ROOT
app.get('/', (req, res) => {
  res.send('Backend API running 🚀');
});

// ROUTES
app.use('/api/students', require('./routes/students'));
app.use('/api/offers', require('./routes/offers'));
app.use('/api/applications', require('./routes/applications'));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('Mongo connected'))
.catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
