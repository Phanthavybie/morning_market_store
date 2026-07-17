const express = require('express')
const { CreateProducts } = require('../controllers/products')
const routerProducts = express.Router()

routerProducts.post("/products", CreateProducts)

module.exports = routerProducts