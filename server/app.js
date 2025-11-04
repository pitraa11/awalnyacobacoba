import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./router/auth.js"; // ⬅️ sesuaikan path-nya

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); // ⬅️ route login

app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
