import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/userModel.js";
import Appointment from "../models/appointmentModel.js";
import Contact from "../models/contactModel.js";
import connectDB from "./db.js";

dotenv.config();

// Connect to MongoDB
connectDB();

// Sample data
const users = [
  {
    fullName: "Super Admin",
    email: "admin@dentalclinic.com",
    password: "admin123",
    gender: "male",
    address: "123 Admin St",
    number: "1234567890",
    admin: "2", // Super admin
  },
  {
    fullName: "Smith",
    email: "dr.smith@dentalclinic.com",
    password: "doctor123",
    gender: "male",
    address: "456 Medical Plaza",
    number: "9876543210",
    specialist: "General Dentist",
    position: "Senior Dentist",
    licenseNumber: "DEN001",
    image: "uploads/USER_PROFILES/doctor1.jpg",
    admin: "1", // Doctor
  },
  {
    fullName: "Johnson",
    email: "dr.johnson@dentalclinic.com",
    password: "doctor123",
    gender: "female",
    address: "789 Health Center",
    number: "9876543211",
    specialist: "Orthodontist",
    position: "Orthodontist Specialist",
    licenseNumber: "DEN002",
    image: "uploads/USER_PROFILES/doctor3.jpg",
    admin: "1", // Doctor
  },
  {
    fullName: "Williams",
    email: "dr.williams@dentalclinic.com",
    password: "doctor123",
    gender: "male",
    address: "321 Dental Ave",
    number: "9876543212",
    specialist: "Oral Surgeon",
    position: "Oral Surgery Specialist",
    licenseNumber: "DEN003",
    image: "uploads/USER_PROFILES/doctor2.jpg",
    admin: "1", // Doctor
  },
  {
    fullName: "John Patient",
    email: "john@example.com",
    password: "john123",
    gender: "male",
    address: "456 User Ave",
    number: "9876543213",
    admin: "0", // Regular patient
  },
];

const appointments = [
  {
    name: "John Doe",
    email: "john@example.com",
    date: new Date("2024-04-01"),
    time: "10:00",
    description: "Regular checkup",
    customerNumber: "9876543210",
    userId: null, // This will be set dynamically when users are created
    doctorId: null, // This will be set dynamically when users are created
    paymentStatus: "Pending",
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    date: new Date("2024-04-02"),
    time: "14:30",
    description: "Follow-up treatment",
    customerNumber: "1234567890",
    userId: null, // This will be set dynamically when users are created
    doctorId: null, // This will be set dynamically when users are created
    paymentStatus: "Pending",
  },
];

// Modify the importData function to properly set userId and doctorId
const importData = async () => {
  try {
    // Clear existing data
   /* await User.deleteMany();
    await Appointment.deleteMany();
    await Contact.deleteMany(); */

    // Import users first
    const createdUsers = await User.create(users);
    const adminUser = createdUsers[0]._id;
    const doctorUser = createdUsers[1]._id; // Dr. Smith
    const regularUser = createdUsers[4]._id; // John Patient

    // Set the user IDs in appointments
    const sampleAppointments = appointments.map((appointment, index) => {
      return {
        ...appointment,
        userId: regularUser, // Patient user for appointments
        doctorId: doctorUser, // Doctor user for appointments
      };
    });

    await Appointment.create(sampleAppointments);
    await Contact.create(contacts);

    console.log("Data imported successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const contacts = [
  {
    name: "Jane Smith",
    email: "jane@example.com",
    subject: "Appointment Query",
    message: "I would like to know more about your dental services.",
    status: "Pending",
  },
  {
    name: "Mike Johnson",
    email: "mike@example.com",
    subject: "Feedback",
    message: "Great service! Thank you for the excellent care.",
    status: "Responded",
  },
];

// Delete Data
const destroyData = async () => {
  try {
    await User.deleteMany();
    await Appointment.deleteMany();
    await Contact.deleteMany();

    console.log("Data destroyed successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Execute based on command line argument
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
