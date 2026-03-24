require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const user = new User({
    username: 'admin',
    password: 'admin123',
    name: 'Admin'
  });

  await user.save();
  console.log("✅ User created successfully");
  process.exit();
});