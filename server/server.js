import "./loadEnv.js";

import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import dns from "dns"

dns.setServers(["1.1.1.1" , "8.8.8.8"])


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("Server is live..."));
app.use("/api/user", userRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/ai", aiRouter);

await connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});