const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = 5000;

// Built-in middleware to parse JSON bodies
app.use(express.json());

// MongoDB Connection (with MongoDB Atlas UR)
const uri = 'mongodb+srv://faridaganzoury_db_user:Mob21cawShJeO0Gc@cluster0.7nhatc6.mongodb.net/courseDB?appName=Cluster0'; 

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

// Mount / Connect the router
app.use('/courses', courseRouter);

// 404 fallback for undefined routes
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
