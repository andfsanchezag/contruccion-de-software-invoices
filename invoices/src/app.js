require('dotenv').config();
const express = require('express');
const app = express();
const invoiceRoutes = require('./interfaces/routes/invoiceRoutes');
const { sequelize, ensureDatabaseExists } = require('./infrastructure/db/connection');

app.use(express.json());
app.use('/invoices', invoiceRoutes);

const PORT = process.env.PORT || 3000;

ensureDatabaseExists()
  .then(() => sequelize.sync({ alter: true }))
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection error:', err);
  });
