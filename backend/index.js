import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import tteRoutes from "./routes/tteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";
import pengaduanRoutes from "./routes/pengaduanRoutes.js";
import komentarRoutes from "./routes/komentarRoutes.js";


dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/tte", tteRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/pengaduan", pengaduanRoutes);
app.use("/api/komentar", komentarRoutes);


app.use((err, req, res, next) => {
  console.error(" Error di server:", err);
  res.status(500).json({ message: "Server internal error", error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);

});
