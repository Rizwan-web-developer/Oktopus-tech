import nodemailer from 'nodemailer';

// Dynamic connection settings for info@oktopus-tech.com
export const transporter = nodemailer.createTransport({
  host: "mail.oktopus-tech.com", // Outgoing SMTP Server
  port: 465,                     // SSL/TLS Secure Port
  secure: true,                  // Port 465 ke liye hamesha true hoga
  auth: {
    user: process.env.EMAIL_USER, // Automatically takes email from .env
    pass: process.env.EMAIL_PASS  // Automatically takes password from .env
  }
});