import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const subscriber = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

subscriber.subscribe("notifications", (err) => {
  if (err) {
    console.error("Failed to subscribe: ", err);
  }
  console.log("Subscribed to notifications channel");
});

subscriber.on("message", (channel, message) => {
  console.log("Received message from ", channel, ":", JSON.parse(message));
});
