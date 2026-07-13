const nodemailer = require('nodemailer');
const asyncHandler = require('express-async-handler');

const sendEmail = asyncHandler(async (data) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // true for port 465, false for 587
    service: 'gmail',
    auth: {
      user: 'worksbotapplications01@gmail.com',
      pass: 'vivl koti rlpb qmlb'
    }
  });
  const mailOptions = {
    from: "worksbotapplications01@gmail.com",
    to: data.to,
    subject: data.subject,
    text: data.message,
    html: data.html
  };

  const info = await transporter.sendMail(mailOptions);

  console.log('Accepted:', info.accepted);
  console.log('Rejected:', info.rejected);
  console.log('Response:', info.response);
  console.log('Message ID:', info.messageId);

  console.log('Email sent');
});

module.exports = sendEmail;
