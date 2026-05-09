// seed.js — Populate the database with sample data
// Run: node seed.js
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Customer = require('./models/Customer');
const Driver = require('./models/Driver');
const Vehicle = require('./models/Vehicle');
const Delivery = require('./models/Delivery');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // ─── Clear existing data ───────────────────────────────
    await User.deleteMany();
    await Customer.deleteMany();
    await Driver.deleteMany();
    await Vehicle.deleteMany();
    await Delivery.deleteMany();
    console.log('Cleared existing data');

    // ─── Create Admin User ─────────────────────────────────
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@crm.com',
      password: 'password123',
    });
    console.log('✅ Admin user created (admin@crm.com / password123)');

    // ─── Create Customers ──────────────────────────────────
    const customers = await Customer.insertMany([
      { name: 'Rajesh Kumar', phone: '9876543210', email: 'rajesh@email.com', address: '12, MG Road, Mumbai' },
      { name: 'Priya Sharma', phone: '9876543211', email: 'priya@email.com', address: '45, Park Street, Kolkata' },
      { name: 'Amit Patel', phone: '9876543212', email: 'amit@email.com', address: '78, Anna Salai, Chennai' },
      { name: 'Sneha Reddy', phone: '9876543213', email: 'sneha@email.com', address: '23, Banjara Hills, Hyderabad' },
      { name: 'Vikram Singh', phone: '9876543214', email: 'vikram@email.com', address: '56, Connaught Place, Delhi' },
    ]);
    console.log('✅ 5 Customers created');

    // ─── Create Drivers ────────────────────────────────────
    const drivers = await Driver.insertMany([
      { name: 'Suresh Yadav', phone: '9988776601', licenseNumber: 'DL-0420210012345', status: 'Available' },
      { name: 'Ramesh Gupta', phone: '9988776602', licenseNumber: 'MH-0220210067890', status: 'On Trip' },
      { name: 'Manoj Tiwari', phone: '9988776603', licenseNumber: 'KA-0120210011111', status: 'Available' },
      { name: 'Deepak Verma', phone: '9988776604', licenseNumber: 'TN-0920210022222', status: 'Off Duty' },
    ]);
    console.log('✅ 4 Drivers created');

    // ─── Create Vehicles ───────────────────────────────────
    const vehicles = await Vehicle.insertMany([
      { vehicleNumber: 'MH-01-AB-1234', type: 'Truck', capacity: '10 Tons', status: 'Available' },
      { vehicleNumber: 'DL-02-CD-5678', type: 'Van', capacity: '2 Tons', status: 'In Use' },
      { vehicleNumber: 'KA-03-EF-9012', type: 'Bike', capacity: '50 Kg', status: 'Available' },
      { vehicleNumber: 'TN-04-GH-3456', type: 'Car', capacity: '500 Kg', status: 'Maintenance' },
    ]);
    console.log('✅ 4 Vehicles created');

    // ─── Create Deliveries ─────────────────────────────────
    await Delivery.insertMany([
      {
        customer: customers[0]._id,
        pickupLocation: 'Warehouse A, Andheri',
        destination: '12, MG Road, Mumbai',
        driver: drivers[0]._id,
        vehicle: vehicles[0]._id,
        status: 'Delivered',
      },
      {
        customer: customers[1]._id,
        pickupLocation: 'Hub B, Salt Lake',
        destination: '45, Park Street, Kolkata',
        driver: drivers[1]._id,
        vehicle: vehicles[1]._id,
        status: 'In Transit',
      },
      {
        customer: customers[2]._id,
        pickupLocation: 'Depot C, Guindy',
        destination: '78, Anna Salai, Chennai',
        driver: drivers[2]._id,
        vehicle: vehicles[2]._id,
        status: 'Pending',
      },
      {
        customer: customers[3]._id,
        pickupLocation: 'Center D, Secunderabad',
        destination: '23, Banjara Hills, Hyderabad',
        driver: drivers[0]._id,
        vehicle: vehicles[0]._id,
        status: 'Pending',
      },
      {
        customer: customers[4]._id,
        pickupLocation: 'Store E, Gurgaon',
        destination: '56, Connaught Place, Delhi',
        driver: drivers[2]._id,
        vehicle: vehicles[2]._id,
        status: 'Cancelled',
      },
      {
        customer: customers[0]._id,
        pickupLocation: 'Warehouse A, Andheri',
        destination: '90, Linking Road, Mumbai',
        driver: drivers[1]._id,
        vehicle: vehicles[1]._id,
        status: 'In Transit',
      },
    ]);
    console.log('✅ 6 Deliveries created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('Login with: admin@crm.com / password123\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedData();
