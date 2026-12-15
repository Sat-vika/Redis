import express from "express";
import { emailQueue } from "./queue.js";
app.use(express.json());

app.post("/welcome-email", async (req, res) => {
  emailQueue.add("welcome-email", 
    {
      to: req.body.to,
      name: req.body.name || "Learner",
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000,
      },
    }
  );
  res.status(200).send("Welcome email job added to the queue");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
