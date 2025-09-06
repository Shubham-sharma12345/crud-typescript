import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import authRoutes from "./routes/auth";
import todoRoutes from "./routes/todos";

const app = express();
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/auth_react");

app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);



app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
