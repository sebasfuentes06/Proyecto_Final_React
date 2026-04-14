import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routes/products.js";
import userRoutes from "./routes/users.js";
import salesRoutes from "./routes/sales.js";



const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/sales", salesRoutes);

//  RUTAS
app.use("/api/products", productRoutes);

//  CONEXIÓN A MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/sistemaVentas")
  .then(() => console.log("Mongo conectado "))
  .catch(err => console.log(err));

//  PRUEBA
app.get("/", (req, res) => {
  res.send("API funcionando ");
});

//  SERVIDOR (SIEMPRE AL FINAL)
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000 ");
});