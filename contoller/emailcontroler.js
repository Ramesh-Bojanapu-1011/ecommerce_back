const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'worksbotapplications01@gmail.com',
    pass: 'vivl koti rlpb qmlb'
  }
});

module.exports = transporter;
