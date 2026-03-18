const generateOTP = require("../utils/generateOTP");

const otpStore = new Map();
const OTP_EXPIRY_MS = 5 * 60 * 1000;

const sendOTP = async (req, res) => {
  const { email, phone } = req.body;
  const recipient = email || phone;

  if (!recipient) {
    return res.status(400).json({ message: "Email or phone is required" });
  }

  const otp = generateOTP();

  otpStore.set(recipient, {
    otp,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
  });

  res.json({
    message: "OTP generated successfully",
    recipient,
    otp,
  });
};

const verifyOTP = async (req, res) => {
  const { email, phone, otp } = req.body;
  const recipient = email || phone;

  if (!recipient || !otp) {
    return res.status(400).json({ message: "Recipient and OTP are required" });
  }

  const record = otpStore.get(recipient);

  if (!record) {
    return res.status(404).json({ message: "OTP not found" });
  }

  if (record.expiresAt < Date.now()) {
    otpStore.delete(recipient);
    return res.status(400).json({ message: "OTP expired" });
  }

  if (record.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  otpStore.delete(recipient);
  res.json({ message: "OTP verified successfully" });
};

module.exports = {
  sendOTP,
  verifyOTP,
};
