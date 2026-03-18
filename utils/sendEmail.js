// utils/sendEmail.js
const nodemailer = require("nodemailer");

/**
 * Send an email using Nodemailer.
 * @param {string} to - Recipient email address.
 * @param {string} subject - Email subject line.
 * @param {string} html - Email HTML content.
 */
const sendEmail = async (to, subject, html) => {
  try {
    const emailUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const emailPass = process.env.SMTP_PASS || process.env.EMAIL_PASSWORD;

    const transporter = nodemailer.createTransport({
      service: "gmail", // or "Outlook", "Yahoo", or custom SMTP host
      auth: {
        user: emailUser, // Your email address
        pass: emailPass, // App-specific password
      },
    });

    const mailOptions = {
      from: `"Property Selling Platform" <${emailUser}>`,
      to,
      subject,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent successfully to ${to}`);
  } catch (err) {
    console.error("❌ Email send failed:", err.message);
    throw new Error("Email could not be sent");
  }
};

module.exports = sendEmail;
