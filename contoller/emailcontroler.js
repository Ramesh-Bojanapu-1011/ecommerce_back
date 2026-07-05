const nodemailer = require('nodemailer');
const asyncHandler = require('express-async-handler');

const sendEmail = asyncHandler(async (data) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // true for port 465, false for 587
    service: 'gmail',
    auth: {
      user: "worksbotapplications01@gmail.com",
      pass: "wgje hirh koqx bpjy"
    }
  });
  const mailOptions = {
    from: process.env.EMAIL_USERNAME,
    to: data.to,
    subject: data.subject,
    text: data.message,
    html: data.html
  };

  await transporter.sendMail(mailOptions);

  console.log('Email sent');
});

module.exports = sendEmail;
