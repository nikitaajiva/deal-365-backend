// utils/generateOTP.js

/**
 * Generate a 6-digit random OTP as a string.
 * @returns {string} OTP code (e.g. "483920")
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

module.exports = generateOTP;
