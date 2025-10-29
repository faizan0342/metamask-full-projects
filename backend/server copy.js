const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const app = express();
 
app.use(express.json());
app.use(cors());
 
mongoose.connect('mongodb://localhost:27017/onboarding', { useNewUrlParser: true, useUnifiedTopology: true });
mongoose.connection.once('open', () => console.log('✅ MongoDB connected'));
 
// User Schema
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  teacher: String,
  hobby: String,
  number: String,
  address: String
});
 
const User = mongoose.model('User', userSchema);
 
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: 'faizanshaikh0342@gmail.com', pass: 'vegp rtfj kgyk prlp' }
});
 
let otpStore = {};
 
// Updated /api/send-otp route
app.post('/api/send-otp', async (req, res) => {
  const { username, email, teacher, hobby, number, address } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
 
  try {
    // Save user data to database
    const newUser = new User({ username, email, teacher, hobby, number, address });
    await newUser.save();
 
    // Save OTP in memory (or you can use a database for production)
    otpStore[email] = otp;
 
    // Send OTP email
    transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: email,
      subject: 'OTP Verification',
      text: `Your OTP is: ${otp}`
    }, (err, info) => {
      if (err) {
        console.error('❌ Error sending OTP:', err);
        return res.status(500).json({ message: 'Error sending OTP' });
      }
      console.log('✅ OTP sent:', info.response);
      res.json({ message: 'OTP sent successfully' });
    });
 
  } catch (error) {
    console.error('❌ Error saving user data:', error);
    res.status(500).json({ message: 'Error saving user data' });
  }
});
 
app.post('/api/verify-otp', (req, res) => {
  const { email, otp } = req.body;
 
  if (otpStore[email] === otp) {
    delete otpStore[email];
    return res.json({ message: 'OTP verified successfully' });
  }
 
  res.status(400).json({ message: 'Invalid OTP' });
});



 
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));