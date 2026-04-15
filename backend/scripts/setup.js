const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const setup = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('DB Connected for setup');

    const adminExists = await User.findOne({ email: 'admin@accuon.com' });
    if (adminExists) {
      console.log('Admin user already exists');
      process.exit();
    }

    const admin = new User({
      name: 'Accuon Admin',
      email: 'admin@accuon.com',
      password: 'adminpassword123' // User should change this immediately
    });

    await admin.save();
    console.log('Admin user created successfully');
    console.log('Email: admin@accuon.com');
    console.log('Password: adminpassword123');
    process.exit();
  } catch (err) {
    console.error('Setup failed:', err);
    process.exit(1);
  }
};

setup();
