import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const app = express();

const redisUrl = process.env.Redis_URL || "redis://localhost:6379";
const redis = new Redis(redisUrl);

app.get("/redis", async (req, res) => {
  const res1 = await redis.ping();
  res.json({ result: res1 });
});

const mongoUrl = process.env.Mongo_URL || "mongodb://localhost:27017/xyz";
const mongo = mongoose.connect(mongoUrl);

app.get("/mongo", async (req, res) => {
  const res2 = mongoose.connection.name;
  res.json({ result: res2 });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
