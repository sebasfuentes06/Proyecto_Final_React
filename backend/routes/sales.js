import express from "express";
import Product from "../models/Product.js";
import Sale from "../models/Sale.js";

const router = express.Router();

// 🔥 CREAR VENTA
router.post("/", async (req, res) => {
  try {
    const { userId, products } = req.body;

    let total = 0;
    let saleProducts = [];

    for (let item of products) {
      const product = await Product.findById(item._id);

      if (!product) {
        return res.status(404).json({ message: "Producto no existe" });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `No hay stock suficiente de ${product.name}`,
        });
      }

      product.stock -= item.quantity;
      await product.save();

      total += product.price * item.quantity;

      saleProducts.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const newSale = new Sale({
      userId,
      products: saleProducts,
      total,
    });

    await newSale.save();

    res.json({
      message: "Venta realizada 🚀",
      sale: newSale,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error en la venta" });
  }
});

// 🔥 HISTORIAL DE COMPRAS
router.get("/:userId", async (req, res) => {
  try {
    const sales = await Sale.find({ userId: req.params.userId });

    res.json(sales);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al obtener ventas" });
  }
});

export default router;