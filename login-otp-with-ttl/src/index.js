import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

function getOtpKey(phone) {
  return `otp:${phone}`;
}

app.post("/otp", async (req, res) => {
  const { phone } = req.body; //validate phone number if necessary
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.set(getOtpKey(phone), otp, "EX", 300); // Set OTP with a TTL of 30seconds
  res.json({ success: true, otp });
});

app.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;
  const savedOtp = await redis.get(getOtpKey(phone));
  if (!savedOtp) {
    return res
      .status(400)
      .json({ success: false, message: "OTP expired or not found" });
  }

  if (savedOtp !== otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  await redis.del(getOtpKey(phone)); // Delete OTP after successful verification
  res.json({ success: true, message: "OTP verified successfully" });
});

app.get("/otp/:phone/ttl", async (req, res) => {
  const { phone } = req.params;
  const ttl = await redis.ttl(getOtpKey(phone));
  res.json({ success: true, ttl });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
