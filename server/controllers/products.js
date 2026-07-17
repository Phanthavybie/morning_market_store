const prisma = require("../config/prisma");

exports.CreateProducts = async (req, res) => {
  try {
    const { product_name, product_title, product_price } = req.body;

    const products = await prisma.products.create({
      data: {
        product_name: product_name,
        product_title: product_title,
        product_price: Number(product_price),
      },
    });

    res.status(201).json({
      success: true,
      message: "created product successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "can not create product" });
    console.error(error.message);
  }
};
