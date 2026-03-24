require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Lead = require('./models/Lead');

const sampleLeads = [
  { name: 'Arjun Sharma', email: 'arjun@techcorp.io', phone: '+91 98765 43210', source: 'Website', status: 'New' },
  { name: 'Priya Nair', email: 'priya.nair@startup.com', phone: '+91 87654 32109', source: 'Referral', status: 'Contacted' },
  { name: 'Rahul Verma', email: 'rahul@enterprise.net', phone: '+91 76543 21098', source: 'Social Media', status: 'Converted' },
  { name: 'Sneha Reddy', email: 'sneha.r@business.in', phone: '+91 65432 10987', source: 'Email Campaign', status: 'New' },
  { name: 'Karan Mehta', email: 'karan.m@agency.co', phone: '+91 54321 09876', source: 'Cold Call', status: 'Contacted' },
  { name: 'Divya Krishnan', email: 'divya.k@solutions.com', phone: '+91 43210 98765', source: 'Event', status: 'Converted' },
  { name: 'Aditya Patel', email: 'aditya.p@ventures.io', phone: '+91 32109 87654', source: 'Website', status: 'New' },
  { name: 'Meera Joshi', email: 'meera.j@digital.in', phone: '+91 21098 76543', source: 'Referral', status: 'New' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create admin user
    await User.deleteMany({});
    await User.create({ username: 'admin', password: 'admin123', name: 'Admin User' });
    console.log('✅ Admin created — username: admin, password: admin123');

    // Create sample leads
    await Lead.deleteMany({});
    await Lead.insertMany(sampleLeads);
    console.log(`✅ ${sampleLeads.length} sample leads created`);

    mongoose.disconnect();
    console.log('🎉 Seed complete!');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
