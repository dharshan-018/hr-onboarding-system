const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Onboarding = require('../models/Onboarding');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'god49639@gmail.com',  
    pass: 'xhpfnjxejguhcxsw'
  }
});

// Generate 5 char auth code
const generateAuthCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

router.post('/send-onboarding', async (req, res) => {
  const { emailId, personId, location, _id } = req.body;

  const authCode = generateAuthCode();

  const mailOptions = {
    from: 'god49639@gmail.com',       
    to: emailId,                        
    subject: 'Onboarding Verification Code',
    text: `Dear Employee,

Your onboarding verification code is: ${authCode}

Please use this code to complete your onboarding process.

Person ID : ${personId}
Location  : ${location}

This code is confidential. Do not share it with anyone.

Regards,
HR Team`
  };

  try {
    await transporter.sendMail(mailOptions);

    // Save authCode to MongoDB
    await Onboarding.findByIdAndUpdate(_id, { authCode: authCode });

    res.json({ success: true, message: 'Auth code sent!', authCode });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;