const express = require("express");
const router = express.Router();
const {
  sendEmailOTP,
  verifyEmailOTP,
} = require("../controllers/emailOtpController");

router.post("/send", sendEmailOTP);
router.post("/verify", verifyEmailOTP);

module.exports = router;
