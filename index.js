import express from "express";
import { rateLimit } from "express-rate-limit";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
import playersroute from "./router/playerRouter.js";
import clubroute from "./router/clubRouter.js";
import staffroute from "./router/staffRouter.js";
import leaugeRouter from "./router/leaugeRouter.js";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_API_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const app = express();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many request, try later.",
});
app.use(limiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/players", playersroute);
app.use("/api/clubs", clubroute);
app.use("/api/staff", staffroute);
app.use("/api/leauge", leaugeRouter);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`server listen on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error.message);
  }
};
startServer();
