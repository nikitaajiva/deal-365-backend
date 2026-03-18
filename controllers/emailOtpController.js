const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");

const emailOtpStore = new Map();
const OTP_EXPIRY_MS = 5 * 60 * 1000;

const sendEmailOTP = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const otp = generateOTP();

  emailOtpStore.set(email, {
    otp,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
  });

  try {
    await sendEmail(
      email,
      "Your OTP Code",
      `<p>Your OTP is <strong>${otp}</strong>. It expires in 5 minutes.</p>`
    );

    res.json({ message: "Email OTP sent successfully" });
  } catch (error) {
    emailOtpStore.delete(email);
    res.status(500).json({ message: error.message });
  }
};

const verifyEmailOTP = async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  const record = emailOtpStore.get(email);

  if (!record) {
    return res.status(404).json({ message: "OTP not found" });
  }

  if (record.expiresAt < Date.now()) {
    emailOtpStore.delete(email);
    return res.status(400).json({ message: "OTP expired" });
  }

  if (record.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  emailOtpStore.delete(email);
  res.json({ message: "Email OTP verified successfully" });
};

module.exports = {
  sendEmailOTP,
  verifyEmailOTP,
};
