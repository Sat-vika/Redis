import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/notify", (req, res) => {
  const payload = {
    title: req.body.title,
    createdAt: new Date().toISOString(),
  }
  publisher.publish("notifications", JSON.stringify(payload));
  res.status(200).send({ message: "Notification sent" });
});

app.listen(3000, () => {
  console.log("Publisher server is running on port 3000");
});