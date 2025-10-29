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

 
// app.post('/api/verify-otp', (req, res) => {
//   const { email, otp } = req.body;
 
//   if (otpStore[email] === otp) {
//     delete otpStore[email];
//     return res.json({ message: 'OTP verified successfully' });
//   }
 
//   res.status(400).json({ message: 'Invalid OTP' });
// });



// app.post('/api/send-notification', async (req, res) => {
//   const { email, subject, message } = req.body;

//   try {
//     await transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: email,
//       subject,
//       text: message,
//     });

//     res.json({ success: true, message: 'Notification sent.' });
//   } catch (err) {
//     console.error('Email error:', err);
//     res.status(500).json({ success: false, message: 'Failed to send email.' });
//   }
// });



app.post('/api/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] === otp) {
    delete otpStore[email];
    return res.json({ message: 'OTP verified successfully', verified: true }); // ✅ FIXED
  }

  res.status(400).json({ message: 'Invalid OTP', verified: false });
});

// ===============================================================add stat ==========



app.post('/api/check-address', async (req, res) => {
  const { address } = req.body;

  if (!address) {
    return res.status(400).json({ message: 'Address is required' });
  }

  try {
    const user = await User.findOne({ address });

    if (!user) {
      return res.status(404).json({ message: 'Address not found in database' });
    }

    await transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: user.email,
      subject: 'MetaMask Address Accessed',
      text: `Hi ${user.username}, your wallet address (${address}) was just accessed or entered.`,
    });

    console.log(`✅ Notification sent to ${user.email}`);

    // 🔧 FIX: respond with what the frontend expects
    res.json({ exists: true, email: user.email });

  } catch (error) {
    console.error('❌ Error checking address or sending email:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});



// ========================================= end code ===========================

// New route to send OTP with just email (no DB storage)
app.post('/api/send-email-otp', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = otp;

  try {
    // Send OTP email
    await transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP is: ${otp}`
    });

    console.log(`✅ OTP sent to ${email}`);
    res.json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error('❌ Failed to send OTP email:', err);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
});

// app.post('/api/verify-otp', (req, res) => {
//   const { email, otp } = req.body;

//   if (otpStore[email] === otp) {
//     delete otpStore[email];
//     return res.json({ message: 'OTP verified successfully', verified: true });
//   }

//   res.status(400).json({ message: 'Invalid OTP', verified: false });
// });


const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));