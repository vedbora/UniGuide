const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./models');
const authRoutes = require('./routes/authRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

db.sequelize.sync().then(() => {
  app.listen(process.env.PORT, () => console.log("Server is running"));
});