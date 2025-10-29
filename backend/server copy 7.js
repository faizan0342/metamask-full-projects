// // =======================================================current code end 6/10/2025==========================

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const nodemailer = require('nodemailer');
// const app = express();
 
// app.use(express.json());
// app.use(cors());
 
// mongoose.connect('mongodb://localhost:27017/onboarding', { useNewUrlParser: true, useUnifiedTopology: true });
// mongoose.connection.once('open', () => console.log('✅ MongoDB connected'));
 
// // User Schema
// const userSchema = new mongoose.Schema({
//   username: String,
//   email: String,
//   teacher: String,
//   hobby: String,
//   number: String,
//   address: String
// });
 
// const User = mongoose.model('User', userSchema);


 
// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: { user: 'faizanshaikh0342@gmail.com', pass: 'vegp rtfj kgyk prlp' }
// });
 
// let otpStore = {};
 
// // Updated /api/send-otp route
// app.post('/api/send-otp', async (req, res) => {
//   const { username, email, teacher, hobby, number, address } = req.body;
//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
 
//   try {
//     // Save user data to database
//     const newUser = new User({ username, email, teacher, hobby, number, address });
//     await newUser.save();
 
//     // Save OTP in memory (or you can use a database for production)
//     otpStore[email] = otp;
 
//     // Send OTP email
//     transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: email,
//       subject: 'OTP Verification',
//       text: `Your OTP is: ${otp}`
//     }, (err, info) => {
//       if (err) {
//         console.error('❌ Error sending OTP:', err);
//         return res.status(500).json({ message: 'Error sending OTP' });
//       }
//       console.log('✅ OTP sent:', info.response);
//       res.json({ message: 'OTP sent successfully' });
//     });
 
//   } catch (error) {
//     console.error('❌ Error saving user data:', error);
//     res.status(500).json({ message: 'Error saving user data' });
//   }
// });

 
// // app.post('/api/verify-otp', (req, res) => {
// //   const { email, otp } = req.body;
 
// //   if (otpStore[email] === otp) {
// //     delete otpStore[email];
// //     return res.json({ message: 'OTP verified successfully' });
// //   }
 
// //   res.status(400).json({ message: 'Invalid OTP' });
// // });



// // app.post('/api/send-notification', async (req, res) => {
// //   const { email, subject, message } = req.body;

// //   try {
// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: email,
// //       subject,
// //       text: message,
// //     });

// //     res.json({ success: true, message: 'Notification sent.' });
// //   } catch (err) {
// //     console.error('Email error:', err);
// //     res.status(500).json({ success: false, message: 'Failed to send email.' });
// //   }
// // });



// app.post('/api/verify-otp', (req, res) => {
//   const { email, otp } = req.body;

//   if (otpStore[email] === otp) {
//     delete otpStore[email];
//     return res.json({ message: 'OTP verified successfully', verified: true }); // ✅ FIXED
//   }

//   res.status(400).json({ message: 'Invalid OTP', verified: false });
// });

// // ===============================================================add stat ==========



// app.post('/api/check-address', async (req, res) => {
//   const { address } = req.body;

//   if (!address) {
//     return res.status(400).json({ message: 'Address is required' });
//   }

//   try {
//     const user = await User.findOne({ address });

//     if (!user) {
//       return res.status(404).json({ message: 'Address not found in database' });
//     }

//     await transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: user.email,
//       subject: 'MetaMask Address Accessed',
//       text: `Hi ${user.username}, your wallet address (${address}) was just accessed or entered.`,
//     });

//     console.log(`✅ Notification sent to ${user.email}`);

//     // 🔧 FIX: respond with what the frontend expects
//     res.json({ exists: true, email: user.email });

//   } catch (error) {
//     console.error('❌ Error checking address or sending email:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// });



// // ========================================= end code ===========================

// // New route to send OTP with just email (no DB storage)
// app.post('/api/send-email-otp', async (req, res) => {
//   const { email } = req.body;

//   if (!email) {
//     return res.status(400).json({ message: 'Email is required' });
//   }

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   otpStore[email] = otp;

//   try {
//     // Send OTP email
//     await transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: email,
//       subject: 'Your OTP Code',
//       text: `Your OTP is: ${otp}`
//     });

//     console.log(`✅ OTP sent to ${email}`);
//     res.json({ message: 'OTP sent successfully' });
//   } catch (err) {
//     console.error('❌ Failed to send OTP email:', err);
//     res.status(500).json({ message: 'Failed to send OTP' });
//   }
// });

// // app.post('/api/verify-otp', (req, res) => {
// //   const { email, otp } = req.body;

// //   if (otpStore[email] === otp) {
// //     delete otpStore[email];
// //     return res.json({ message: 'OTP verified successfully', verified: true });
// //   }

// //   res.status(400).json({ message: 'Invalid OTP', verified: false });
// // });


// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



// // =======================================================current code end 6/10/2025==========================





// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');
// // const nodemailer = require('nodemailer');
// // const twilio = require('twilio');
// // const app = express();

// // // === Twilio credentials ===
// // const accountSid = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
// // const authToken = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
// // // const twilioPhone = '+16464274510';
// // const twilioPhone = '+18056699116';
// // const twilioClient = twilio(accountSid, authToken);

// // // === OTP Stores ===
// // const emailOtps = new Map();
// // const phoneOtps = new Map();

// // // === Middleware ===
// // app.use(express.json());
// // app.use(cors());

// // // === MongoDB Connection ===
// // mongoose.connect('mongodb://localhost:27017/onboarding', {
// //   useNewUrlParser: true,
// //   useUnifiedTopology: true,
// // });
// // mongoose.connection.once('open', () => console.log('✅ MongoDB connected'));

// // // === User Schema ===
// // const UserSchema = new mongoose.Schema({
// //   username: String,
// //   email: { type: String, unique: true },
// //   teacher: String,
// //   hobby: String,
// //   number: String,
// //   address: String,
// // });

// // const User = mongoose.model('User', UserSchema);

// // // === Send OTP Endpoint ===
// // app.post('/api/send-otp', async (req, res) => {
// //   const { username, email, teacher, hobby, number, address } = req.body;



// //   if (!username || !email || !teacher || !hobby || !number || !address) {
// //     return res.status(400).json({ message: 'All fields are required' });
// //   }

// //   const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
// //   const phoneOtp = Math.floor(100000 + Math.random() * 900000).toString();

// //   emailOtps.set(email, emailOtp);
// //   phoneOtps.set(number, phoneOtp);

// //   // === Send Email OTP ===
// //   try {
// //     const transporter = nodemailer.createTransport({
// //       service: 'gmail',
// //       auth: {
// //         user: 'faizanshaikh0342@gmail.com',
// //         pass: 'vegp rtfj kgyk prlp',
// //       },
// //     });

// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: email,
// //       subject: 'Your Email OTP',
// //       text: `Your OTP is: ${emailOtp}`,
// //     });

// //     console.log(`✅ Email OTP sent to ${email}: ${emailOtp}`);
// //   } catch (err) {
// //     console.error(`❌ Email Error: ${err.message}`);
// //     return res.status(500).json({ message: 'Failed to send email OTP', error: err.message });
// //   }

// //   // === Send Phone OTP via Twilio ===
// //   try {
// //     const message = await twilioClient.messages.create({
// //       body: `Your phone OTP is: ${phoneOtp}`,
// //       from: twilioPhone,
// //       to: number,
// //     });

// //     console.log(`✅ Phone OTP sent to ${number}: ${phoneOtp}`);
// //     res.status(200).json({ message: 'OTPs sent successfully' });

// //   } catch (err) {
// //     console.error(`❌ Twilio Error: ${err.message}`);
// //     res.status(500).json({ message: 'Failed to send phone OTP', error: err.message });
// //   }
// // });

// // // === Verify OTP Endpoint ===
// // app.post('/api/verify-otp', async (req, res) => {
// //   const { email, number, username , teacher , hobby, address ,emailOtp, phoneOtp } = req.body;
// // //   email, number , username, teacher, hobby, address

// //   console.log("======> email" , email)
// //   console.log("======> email" , number)
// //   console.log("======> email" , username)
// //   console.log("======> email" , teacher)
// //   console.log("======> email" , address)
// //     console.log("======> email" , emailOtp)
// //   console.log("======> email" , phoneOtp)

// //   if (!email || !number || !emailOtp || !phoneOtp) {
// //     return res.status(400).json({ message: 'All fields and OTPs are required' });
// //   }

// //   const validEmailOtp = emailOtps.get(email);
// //   const validPhoneOtp = phoneOtps.get(number);

// //   if (validEmailOtp !== emailOtp || validPhoneOtp !== phoneOtp) {
// //     return res.status(401).json({ message: 'Invalid OTP(s)' });
// //   }

// //   try {
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return res.status(409).json({ message: 'Email already registered' });
// //     }

// //     // const newUser = new User({ email, number });
// //     const newUser = new User({  username, email, teacher, hobby, number, address });
// //     const savedUser = await newUser.save();

// //     emailOtps.delete(email);
// //     phoneOtps.delete(number);

// //     res.status(201).json({ message: 'User verified and saved successfully', user: savedUser });

// //   } catch (err) {
// //     console.error(`❌ Database Error: ${err.message}`);
// //     res.status(500).json({ message: 'Error saving user', error: err.message });
// //   }
// // });

// // //====================================== to added for transfer token  start code ======================================================
// // // const otpStore = {}; 

// // //     const transporter = nodemailer.createTransport({
// // //       service: 'gmail',
// // //       auth: {
// // //         user: 'faizanshaikh0342@gmail.com',
// // //         pass: 'vegp rtfj kgyk prlp',
// // //       },
// // //     });

// // // app.post('/api/send-email-otp', async (req, res) => {
// // //   const { email } = req.body;

// // //   if (!email) {
// // //     return res.status(400).json({ message: 'Email is required' });
// // //   }

// // //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// // //   otpStore[email] = otp;

// // //   try {
// // //     // Send OTP email
// // //     await transporter.sendMail({
// // //       from: 'faizanshaikh0342@gmail.com',
// // //       to: email,
// // //       subject: 'Your OTP Code',
// // //       text: `Your OTP is: ${otp}`
// // //     });

// // //     console.log(`✅ OTP sent to ${email}`);
// // //     res.json({ message: 'OTP sent successfully' });
// // //   } catch (err) {
// // //     console.error('❌ Failed to send OTP email:', err);
// // //     res.status(500).json({ message: 'Failed to send OTP' });
// // //   }
// // // });



// // // app.post('/api/verify-otps', (req, res) => {
// // //   const { email, otp } = req.body;

// // //   if (otpStore[email] === otp) {
// // //     delete otpStore[email];
// // //     return res.json({ message: 'OTP verified successfully', verified: true }); // ✅ FIXED
// // //   }

// // //   res.status(400).json({ message: 'Invalid OTP', verified: false });
// // // });



// // const otpStore = {};

// // // const dummyUsers = [
// // //   {
// // //     address: '123 Street ABC',
// // //     email: 'example@gmail.com',
// // //     phone: '+919876543210',
// // //   },
// // // ];

// // // Address lookup
// // app.post('/api/get-user-by-address', async (req, res) => {
// //   try {
// //     const user = await User.findOne({ address: req.body.address });

// //     if (!user) {
// //       return res.status(404).json({ message: 'User not found' });
// //     }

// //     res.json({ email: user.email, phone: user.phone });
// //   } catch (err) {
// //     res.status(500).json({ message: 'Database error', error: err.message });
// //   }
// // });

// //     const transporter = nodemailer.createTransport({
// //       service: 'gmail',
// //       auth: {
// //         user: 'faizanshaikh0342@gmail.com',
// //         pass: 'vegp rtfj kgyk prlp',
// //       },
// //     });

// // // Send email OTP
// // app.post('/api/send-email-otp', async (req, res) => {
// //   const { email } = req.body;

// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   otpStore[email] = otp;

// //   try {
// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: email,
// //       subject: 'Your OTP Code',
// //       text: `Your OTP is: ${otp}`
// //     });
// //     res.json({ message: 'OTP sent successfully' });
// //   } catch (err) {
// //     res.status(500).json({ message: 'Failed to send OTP' });
// //   }
// // });

// // // Simulated SMS OTP (replace with real SMS API)
// // app.post('/api/send-sms-otp', async (req, res) => {
// //   const { phone } = req.body;

// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   otpStore[phone] = otp;

// //   console.log(`📲 Simulated SMS to ${phone}: OTP is ${otp}`);
// //   res.json({ message: 'SMS OTP sent successfully' });
// // });

// // // Reuse verification for email or phone
// // app.post('/api/verify-otps', (req, res) => {
// //   const { email, otp } = req.body;

// //   if (otpStore[email] === otp) {
// //     delete otpStore[email];
// //     return res.json({ message: 'OTP verified successfully', verified: true });
// //   }

// //   res.status(400).json({ message: 'Invalid OTP', verified: false });
// // });




// // //====================================== to added for transfer token end code ======================================================



// // // ============================================= to import wallet other chrome start ======================

// // // app.post('/api/check-address', async (req, res) => {
// // //   const { address } = req.body;

// // //   if (!address) {
// // //     return res.status(400).json({ message: 'Address is required' });
// // //   }

// // //   try {
// // //     const user = await User.findOne({ address });

// // //     if (!user) {
// // //       return res.status(404).json({ message: 'Address not found in database' });
// // //     }

// // //     await transporter.sendMail({
// // //       from: 'faizanshaikh0342@gmail.com',
// // //       to: user.email,
// // //       subject: 'MetaMask Address Accessed',
// // //       text: `Hi ${user.username}, your wallet address (${address}) was just accessed or entered.`,
// // //     });

// // //     console.log(`✅ Notification sent to ${user.email}`);

// // //     // 🔧 FIX: respond with what the frontend expects
// // //     res.json({ exists: true, email: user.email });

// // //   } catch (error) {
// // //     console.error('❌ Error checking address or sending email:', error);
// // //     res.status(500).json({ message: 'Internal server error' });
// // //   }
// // // });


// // app.post('/api/initiate-verification', async (req, res) => {
// //   const { address } = req.body;
// //   if (!address) return res.status(400).json({ message: 'Address required' });

// //   try {
// //     const user = await User.findOne({ address });
// //     if (!user) return res.json({ exists: false });

// //     // Generate 6-digit OTPs
// //     const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
// //     const smsOtp = Math.floor(100000 + Math.random() * 900000).toString();

// //     // Save OTPs temporarily (ideally store in DB or memory like Redis)
// //     user.emailOtp = emailOtp;
// //     user.smsOtp = smsOtp;
// //     await user.save();

// //     // Send email
// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: user.email,
// //       subject: 'Your Email OTP',
// //       text: `Your email OTP is: ${emailOtp}`,
// //     });

// //     // Mock SMS sending
// //     console.log(`📱 SMS OTP to ${user.phone}: ${smsOtp}`);

// //     res.json({
// //       exists: true,
// //       email: user.email,
// //       phone: user.phone,
// //       username: user.username,
// //     });
// //   } catch (error) {
// //     console.error('Verification init error:', error);
// //     res.status(500).json({ message: 'Internal error' });
// //   }
// // });

// // app.post('/api/verify-otp', async (req, res) => {
// //   const { address, emailOtp, smsOtp } = req.body;
// //   if (!address || !emailOtp || !smsOtp) {
// //     return res.status(400).json({ verified: false, message: 'All fields required' });
// //   }

// //   try {
// //     const user = await User.findOne({ address });
// //     if (
// //       !user ||
// //       user.emailOtp !== emailOtp ||
// //       user.smsOtp !== smsOtp
// //     ) {
// //       return res.json({ verified: false });
// //     }

// //     // Clear OTPs
// //     user.emailOtp = null;
// //     user.smsOtp = null;
// //     await user.save();

// //     res.json({ verified: true });
// //   } catch (error) {
// //     console.error('OTP verification error:', error);
// //     res.status(500).json({ verified: false });
// //   }
// // });

// // // ====================================================to import wallet code end ======================
// // // POST /api/submit-kyc
// // // multer middleware to handle file uploads

// // // === Start Server ===
// // const PORT = 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });




// // ============================ this is KYC code start only image putting ================================  


// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');
// // const nodemailer = require('nodemailer');
// // const twilio = require('twilio');
// // const app = express();
// // const multer = require('multer');
// // const path = require('path');
// // const fs = require('fs');

// // // === Twilio credentials ===
// // const accountSid = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
// // const authToken = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
// // // const twilioPhone = '+16464274510';
// // const twilioPhone = '+18056699116';
// // const twilioClient = twilio(accountSid, authToken);

// // // === OTP Stores ===
// // const emailOtps = new Map();
// // const phoneOtps = new Map();

// // // === Middleware ===
// // app.use(express.json());
// // app.use(cors());

// // // === MongoDB Connection ===
// // mongoose.connect('mongodb://localhost:27017/onboarding', {
// //   useNewUrlParser: true,
// //   useUnifiedTopology: true,
// // });
// // mongoose.connection.once('open', () => console.log('✅ MongoDB connected'));

// // // === User Schema ===
// // const UserSchema = new mongoose.Schema({
// //   username: String,
// //   email: { type: String, unique: true },
// //   teacher: String,
// //   hobby: String,
// //   number: String,
// //   address: String,
// // });

// // const User = mongoose.model('User', UserSchema);


// // const storage = multer.diskStorage({
// //   destination: (req, file, cb) => {
// //     cb(null, 'uploads/'); // Make sure this folder exists
// //   },
// //   filename: (req, file, cb) => {
// //     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
// //     const ext = path.extname(file.originalname);
// //     cb(null, file.fieldname + '-' + uniqueSuffix + ext);
// //   }
// // });

// // const upload = multer({ storage: storage });


// // app.post('/api/submit-kyc', upload.fields([
// //   { name: 'kycId', maxCount: 1 },
// //   { name: 'kycPhoto', maxCount: 1 }
// // ]), (req, res) => {
// //   const { email, address } = req.body;
// //   const kycId = req.files['kycId']?.[0];
// //   const kycPhoto = req.files['kycPhoto']?.[0];

// //   if (!kycId || !kycPhoto) {
// //     return res.status(400).json({ message: 'Both ID and Photo are required' });
// //   }

// //   // Save to database here (or just log for now)
// //   console.log("Received KYC for:", email, address);
// //   console.log("ID file:", kycId.path);
// //   console.log("Photo file:", kycPhoto.path);

// //   res.status(200).json({ message: "KYC submitted successfully" });
// // });

// // // ✅ Auto-create uploads folder if missing
// // const uploadPath = path.join(__dirname, 'uploads');
// // if (!fs.existsSync(uploadPath)) {
// //   fs.mkdirSync(uploadPath);
// // }

// // // === Send OTP Endpoint ===
// // app.post('/api/send-otp', async (req, res) => {
// //   const { username, email, teacher, hobby, number, address } = req.body;



// //   if (!username || !email || !teacher || !hobby || !number || !address) {
// //     return res.status(400).json({ message: 'All fields are required' });
// //   }

// //   const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
// //   const phoneOtp = Math.floor(100000 + Math.random() * 900000).toString();

// //   emailOtps.set(email, emailOtp);
// //   phoneOtps.set(number, phoneOtp);

// //   // === Send Email OTP ===
// //   try {
// //     const transporter = nodemailer.createTransport({
// //       service: 'gmail',
// //       auth: {
// //         user: 'faizanshaikh0342@gmail.com',
// //         pass: 'vegp rtfj kgyk prlp',
// //       },
// //     });

// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: email,
// //       subject: 'Your Email OTP',
// //       text: `Your OTP is: ${emailOtp}`,
// //     });

// //     console.log(`✅ Email OTP sent to ${email}: ${emailOtp}`);
// //   } catch (err) {
// //     console.error(`❌ Email Error: ${err.message}`);
// //     return res.status(500).json({ message: 'Failed to send email OTP', error: err.message });
// //   }

// //   // === Send Phone OTP via Twilio ===
// //   try {
// //     const message = await twilioClient.messages.create({
// //       body: `Your phone OTP is: ${phoneOtp}`,
// //       from: twilioPhone,
// //       to: number,
// //     });

// //     console.log(`✅ Phone OTP sent to ${number}: ${phoneOtp}`);
// //     res.status(200).json({ message: 'OTPs sent successfully' });

// //   } catch (err) {
// //     console.error(`❌ Twilio Error: ${err.message}`);
// //     res.status(500).json({ message: 'Failed to send phone OTP', error: err.message });
// //   }
// // });

// // // === Verify OTP Endpoint ===
// // app.post('/api/verify-otp', async (req, res) => {
// //   const { email, number, username , teacher , hobby, address ,emailOtp, phoneOtp } = req.body;
// // //   email, number , username, teacher, hobby, address

// //   console.log("======> email" , email)
// //   console.log("======> email" , number)
// //   console.log("======> email" , username)
// //   console.log("======> email" , teacher)
// //   console.log("======> email" , address)
// //     console.log("======> email" , emailOtp)
// //   console.log("======> email" , phoneOtp)

// //   if (!email || !number || !emailOtp || !phoneOtp) {
// //     return res.status(400).json({ message: 'All fields and OTPs are required' });
// //   }

// //   const validEmailOtp = emailOtps.get(email);
// //   const validPhoneOtp = phoneOtps.get(number);

// //   if (validEmailOtp !== emailOtp || validPhoneOtp !== phoneOtp) {
// //     return res.status(401).json({ message: 'Invalid OTP(s)' });
// //   }

// //   try {
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return res.status(409).json({ message: 'Email already registered' });
// //     }

// //     // const newUser = new User({ email, number });
// //     const newUser = new User({  username, email, teacher, hobby, number, address });
// //     const savedUser = await newUser.save();

// //     emailOtps.delete(email);
// //     phoneOtps.delete(number);

// //     res.status(201).json({ message: 'User verified and saved successfully', user: savedUser });

// //   } catch (err) {
// //     console.error(`❌ Database Error: ${err.message}`);
// //     res.status(500).json({ message: 'Error saving user', error: err.message });
// //   }
// // });

// // //====================================== to added for transfer token  start code ======================================================
// // // const otpStore = {}; 

// // //     const transporter = nodemailer.createTransport({
// // //       service: 'gmail',
// // //       auth: {
// // //         user: 'faizanshaikh0342@gmail.com',
// // //         pass: 'vegp rtfj kgyk prlp',
// // //       },
// // //     });

// // // app.post('/api/send-email-otp', async (req, res) => {
// // //   const { email } = req.body;

// // //   if (!email) {
// // //     return res.status(400).json({ message: 'Email is required' });
// // //   }

// // //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// // //   otpStore[email] = otp;

// // //   try {
// // //     // Send OTP email
// // //     await transporter.sendMail({
// // //       from: 'faizanshaikh0342@gmail.com',
// // //       to: email,
// // //       subject: 'Your OTP Code',
// // //       text: `Your OTP is: ${otp}`
// // //     });

// // //     console.log(`✅ OTP sent to ${email}`);
// // //     res.json({ message: 'OTP sent successfully' });
// // //   } catch (err) {
// // //     console.error('❌ Failed to send OTP email:', err);
// // //     res.status(500).json({ message: 'Failed to send OTP' });
// // //   }
// // // });



// // // app.post('/api/verify-otps', (req, res) => {
// // //   const { email, otp } = req.body;

// // //   if (otpStore[email] === otp) {
// // //     delete otpStore[email];
// // //     return res.json({ message: 'OTP verified successfully', verified: true }); // ✅ FIXED
// // //   }

// // //   res.status(400).json({ message: 'Invalid OTP', verified: false });
// // // });



// // const otpStore = {};

// // // const dummyUsers = [
// // //   {
// // //     address: '123 Street ABC',
// // //     email: 'example@gmail.com',
// // //     phone: '+919876543210',
// // //   },
// // // ];

// // // Address lookup
// // app.post('/api/get-user-by-address', async (req, res) => {
// //   try {
// //     const user = await User.findOne({ address: req.body.address });

// //     if (!user) {
// //       return res.status(404).json({ message: 'User not found' });
// //     }

// //     res.json({ email: user.email, phone: user.phone });
// //   } catch (err) {
// //     res.status(500).json({ message: 'Database error', error: err.message });
// //   }
// // });

// //     const transporter = nodemailer.createTransport({
// //       service: 'gmail',
// //       auth: {
// //         user: 'faizanshaikh0342@gmail.com',
// //         pass: 'vegp rtfj kgyk prlp',
// //       },
// //     });

// // // Send email OTP
// // app.post('/api/send-email-otp', async (req, res) => {
// //   const { email } = req.body;

// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   otpStore[email] = otp;

// //   try {
// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: email,
// //       subject: 'Your OTP Code',
// //       text: `Your OTP is: ${otp}`
// //     });
// //     res.json({ message: 'OTP sent successfully' });
// //   } catch (err) {
// //     res.status(500).json({ message: 'Failed to send OTP' });
// //   }
// // });

// // // Simulated SMS OTP (replace with real SMS API)
// // app.post('/api/send-sms-otp', async (req, res) => {
// //   const { phone } = req.body;

// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   otpStore[phone] = otp;

// //   console.log(`📲 Simulated SMS to ${phone}: OTP is ${otp}`);
// //   res.json({ message: 'SMS OTP sent successfully' });
// // });

// // // Reuse verification for email or phone
// // app.post('/api/verify-otps', (req, res) => {
// //   const { email, otp } = req.body;

// //   if (otpStore[email] === otp) {
// //     delete otpStore[email];
// //     return res.json({ message: 'OTP verified successfully', verified: true });
// //   }

// //   res.status(400).json({ message: 'Invalid OTP', verified: false });
// // });




// // //====================================== to added for transfer token end code ======================================================



// // // ============================================= to import wallet other chrome start ======================

// // // app.post('/api/check-address', async (req, res) => {
// // //   const { address } = req.body;

// // //   if (!address) {
// // //     return res.status(400).json({ message: 'Address is required' });
// // //   }

// // //   try {
// // //     const user = await User.findOne({ address });

// // //     if (!user) {
// // //       return res.status(404).json({ message: 'Address not found in database' });
// // //     }

// // //     await transporter.sendMail({
// // //       from: 'faizanshaikh0342@gmail.com',
// // //       to: user.email,
// // //       subject: 'MetaMask Address Accessed',
// // //       text: `Hi ${user.username}, your wallet address (${address}) was just accessed or entered.`,
// // //     });

// // //     console.log(`✅ Notification sent to ${user.email}`);

// // //     // 🔧 FIX: respond with what the frontend expects
// // //     res.json({ exists: true, email: user.email });

// // //   } catch (error) {
// // //     console.error('❌ Error checking address or sending email:', error);
// // //     res.status(500).json({ message: 'Internal server error' });
// // //   }
// // // });


// // app.post('/api/initiate-verification', async (req, res) => {
// //   const { address } = req.body;
// //   if (!address) return res.status(400).json({ message: 'Address required' });

// //   try {
// //     const user = await User.findOne({ address });
// //     if (!user) return res.json({ exists: false });

// //     // Generate 6-digit OTPs
// //     const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
// //     const smsOtp = Math.floor(100000 + Math.random() * 900000).toString();

// //     // Save OTPs temporarily (ideally store in DB or memory like Redis)
// //     user.emailOtp = emailOtp;
// //     user.smsOtp = smsOtp;
// //     await user.save();

// //     // Send email
// //     await transporter.sendMail({
// //       from: 'faizanshaikh0342@gmail.com',
// //       to: user.email,
// //       subject: 'Your Email OTP',
// //       text: `Your email OTP is: ${emailOtp}`,
// //     });

// //     // Mock SMS sending
// //     console.log(`📱 SMS OTP to ${user.phone}: ${smsOtp}`);

// //     res.json({
// //       exists: true,
// //       email: user.email,
// //       phone: user.phone,
// //       username: user.username,
// //     });
// //   } catch (error) {
// //     console.error('Verification init error:', error);
// //     res.status(500).json({ message: 'Internal error' });
// //   }
// // });

// // app.post('/api/verify-otp', async (req, res) => {
// //   const { address, emailOtp, smsOtp } = req.body;
// //   if (!address || !emailOtp || !smsOtp) {
// //     return res.status(400).json({ verified: false, message: 'All fields required' });
// //   }

// //   try {
// //     const user = await User.findOne({ address });
// //     if (
// //       !user ||
// //       user.emailOtp !== emailOtp ||
// //       user.smsOtp !== smsOtp
// //     ) {
// //       return res.json({ verified: false });
// //     }

// //     // Clear OTPs
// //     user.emailOtp = null;
// //     user.smsOtp = null;
// //     await user.save();

// //     res.json({ verified: true });
// //   } catch (error) {
// //     console.error('OTP verification error:', error);
// //     res.status(500).json({ verified: false });
// //   }
// // });

// // // ====================================================to import wallet code end ======================
// // // POST /api/submit-kyc
// // // multer middleware to handle file uploads

// // // === Start Server ===
// // const PORT = 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });




// // ============================ this is KYC code end only image putting ================================  



const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const app = express();

// === Twilio credentials ===
const accountSid = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
const authToken = '0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
// const twilioPhone = '+16464274510';
const twilioPhone = '+18056699116';
const twilioClient = twilio(accountSid, authToken);

// === OTP Stores ===
const emailOtps = new Map();
const phoneOtps = new Map();

// === Middleware ===
app.use(express.json());
app.use(cors());

// === MongoDB Connection ===
mongoose.connect('mongodb://localhost:27017/onboarding', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once('open', () => console.log('✅ MongoDB connected'));

// === User Schema ===
const UserSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true },
  teacher: String,
  hobby: String,
  number: String,
  address: String,
});

const User = mongoose.model('User', UserSchema);

// === Send OTP Endpoint ===
app.post('/api/send-otp', async (req, res) => {
  const { username, email, teacher, hobby, number, address } = req.body;



  if (!username || !email || !teacher || !hobby || !number || !address) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
  const phoneOtp = Math.floor(100000 + Math.random() * 900000).toString();

  emailOtps.set(email, emailOtp);
  phoneOtps.set(number, phoneOtp);

  // === Send Email OTP ===
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'faizanshaikh0342@gmail.com',
        pass: 'vegp rtfj kgyk prlp',
      },
    });

    await transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: email,
      subject: 'Your Email OTP',
      text: `Your OTP is: ${emailOtp}`,
    });

    console.log(`✅ Email OTP sent to ${email}: ${emailOtp}`);
  } catch (err) {
    console.error(`❌ Email Error: ${err.message}`);
    return res.status(500).json({ message: 'Failed to send email OTP', error: err.message });
  }

  // === Send Phone OTP via Twilio ===
  try {
    const message = await twilioClient.messages.create({
      body: `Your phone OTP is: ${phoneOtp}`,
      from: twilioPhone,
      to: number,
    });

    console.log(`✅ Phone OTP sent to ${number}: ${phoneOtp}`);
    res.status(200).json({ message: 'OTPs sent successfully' });

  } catch (err) {
    console.error(`❌ Twilio Error: ${err.message}`);
    res.status(500).json({ message: 'Failed to send phone OTP', error: err.message });
  }
});

// === Verify OTP Endpoint ===
app.post('/api/verify-otp', async (req, res) => {
  const { email, number, username , teacher , hobby, address ,emailOtp, phoneOtp } = req.body;
//   email, number , username, teacher, hobby, address

  console.log("======> email" , email)
  console.log("======> email" , number)
  console.log("======> email" , username)
  console.log("======> email" , teacher)
  console.log("======> email" , address)
    console.log("======> email" , emailOtp)
  console.log("======> email" , phoneOtp)

  if (!email || !number || !emailOtp || !phoneOtp) {
    return res.status(400).json({ message: 'All fields and OTPs are required' });
  }

  const validEmailOtp = emailOtps.get(email);
  const validPhoneOtp = phoneOtps.get(number);

  if (validEmailOtp !== emailOtp || validPhoneOtp !== phoneOtp) {
    return res.status(401).json({ message: 'Invalid OTP(s)' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // const newUser = new User({ email, number });
    const newUser = new User({  username, email, teacher, hobby, number, address });
    const savedUser = await newUser.save();

    emailOtps.delete(email);
    phoneOtps.delete(number);

    res.status(201).json({ message: 'User verified and saved successfully', user: savedUser });

  } catch (err) {
    console.error(`❌ Database Error: ${err.message}`);
    res.status(500).json({ message: 'Error saving user', error: err.message });
  }
});

//====================================== to added for transfer token  start code ======================================================
// const otpStore = {}; 

//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: 'faizanshaikh0342@gmail.com',
//         pass: 'vegp rtfj kgyk prlp',
//       },
//     });

// app.post('/api/send-email-otp', async (req, res) => {
//   const { email } = req.body;

//   if (!email) {
//     return res.status(400).json({ message: 'Email is required' });
//   }

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   otpStore[email] = otp;

//   try {
//     // Send OTP email
//     await transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: email,
//       subject: 'Your OTP Code',
//       text: `Your OTP is: ${otp}`
//     });

//     console.log(`✅ OTP sent to ${email}`);
//     res.json({ message: 'OTP sent successfully' });
//   } catch (err) {
//     console.error('❌ Failed to send OTP email:', err);
//     res.status(500).json({ message: 'Failed to send OTP' });
//   }
// });



// app.post('/api/verify-otps', (req, res) => {
//   const { email, otp } = req.body;

//   if (otpStore[email] === otp) {
//     delete otpStore[email];
//     return res.json({ message: 'OTP verified successfully', verified: true }); // ✅ FIXED
//   }

//   res.status(400).json({ message: 'Invalid OTP', verified: false });
// });



const otpStore = {};

// const dummyUsers = [
//   {
//     address: '123 Street ABC',
//     email: 'example@gmail.com',
//     phone: '+919876543210',
//   },
// ];

// Address lookup
// app.post('/api/get-user-by-address', async (req, res) => {
//   try {
//     const user = await User.findOne({ address: req.body.address });

//     if (!user) {
//       return res.status(404).json({ message: 'User not found' });
//     }

//     res.json({ email: user.email, phone: user.phone });
//   } catch (err) {
//     res.status(500).json({ message: 'Database error', error: err.message });
//   }
// });

app.post('/api/get-user-by-address', async (req, res) => {
  try {
    const user = await User.findOne({ address: req.body.address });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      email: user.email,
      phone: user.phone,
      teacher: user.teacher,
      hobby: user.hobby,
      number: user.number,
    });
  } catch (err) {
    res.status(500).json({ message: 'Database error', error: err.message });
  }
});


    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'faizanshaikh0342@gmail.com',
        pass: 'vegp rtfj kgyk prlp',
      },
    });

// Send email OTP
app.post('/api/send-email-otp', async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = otp;

  try {
    await transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP is: ${otp}`
    });
    res.json({ message: 'OTP sent successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send OTP' });
  }
});

// Simulated SMS OTP (replace with real SMS API)
app.post('/api/send-sms-otp', async (req, res) => {
  const { phone } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = otp;

  console.log(`📲 Simulated SMS to ${phone}: OTP is ${otp}`);
  res.json({ message: 'SMS OTP sent successfully' });
});

// Reuse verification for email or phone
app.post('/api/verify-otps', (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] === otp) {
    delete otpStore[email];
    return res.json({ message: 'OTP verified successfully', verified: true });
  }

  res.status(400).json({ message: 'Invalid OTP', verified: false });
});




//====================================== to added for transfer token end code ======================================================



// ============================================= to import wallet other chrome start ======================

// app.post('/api/check-address', async (req, res) => {
//   const { address } = req.body;

//   if (!address) {
//     return res.status(400).json({ message: 'Address is required' });
//   }

//   try {
//     const user = await User.findOne({ address });

//     if (!user) {
//       return res.status(404).json({ message: 'Address not found in database' });
//     }

//     await transporter.sendMail({
//       from: 'faizanshaikh0342@gmail.com',
//       to: user.email,
//       subject: 'MetaMask Address Accessed',
//       text: `Hi ${user.username}, your wallet address (${address}) was just accessed or entered.`,
//     });

//     console.log(`✅ Notification sent to ${user.email}`);

//     // 🔧 FIX: respond with what the frontend expects
//     res.json({ exists: true, email: user.email });

//   } catch (error) {
//     console.error('❌ Error checking address or sending email:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// });


app.post('/api/initiate-verification', async (req, res) => {
  const { address } = req.body;
  if (!address) return res.status(400).json({ message: 'Address required' });

  try {
    const user = await User.findOne({ address });
    if (!user) return res.json({ exists: false });

    // Generate 6-digit OTPs
    const emailOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const smsOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTPs temporarily (ideally store in DB or memory like Redis)
    user.emailOtp = emailOtp;
    user.smsOtp = smsOtp;
    await user.save();

    // Send email
    await transporter.sendMail({
      from: 'faizanshaikh0342@gmail.com',
      to: user.email,
      subject: 'Your Email OTP',
      text: `Your email OTP is: ${emailOtp}`,
    });

    // Mock SMS sending
    console.log(`📱 SMS OTP to ${user.phone}: ${smsOtp}`);

    res.json({
      exists: true,
      email: user.email,
      phone: user.phone,
      username: user.username,
    });
  } catch (error) {
    console.error('Verification init error:', error);
    res.status(500).json({ message: 'Internal error' });
  }
});

app.post('/api/verify-otp', async (req, res) => {
  const { address, emailOtp, smsOtp } = req.body;
  if (!address || !emailOtp || !smsOtp) {
    return res.status(400).json({ verified: false, message: 'All fields required' });
  }

  try {
    const user = await User.findOne({ address });
    if (
      !user ||
      user.emailOtp !== emailOtp ||
      user.smsOtp !== smsOtp
    ) {
      return res.json({ verified: false });
    }

    // Clear OTPs
    user.emailOtp = null;
    user.smsOtp = null;
    await user.save();

    res.json({ verified: true });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({ verified: false });
  }
});

// ====================================================to import wallet code end ======================
// POST /api/submit-kyc
// multer middleware to handle file uploads

// === Start Server ===
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
