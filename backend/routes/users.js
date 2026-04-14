import express from "express";
import User from "../models/User.js";

const router = express.Router();

// 🔥 REGISTRAR USUARIO
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Error al crear usuario" });
  }
});

// 🔥 LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.status(400).json({ message: "Usuario no existe" });
  }

  res.json(user);
});

// 🔥 NUEVO: LISTAR CLIENTES
router.get("/", async (req, res) => {
  try {
    const users = await User.find({ role: "client" });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios" });
  }
});

export default router;