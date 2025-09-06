import express from "express";
import cors from "cors";
import apiRouter from "./routes/todoapi";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // allow frontend requests

app.use(express.json()); // parse JSON body

// Routes
app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
