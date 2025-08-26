const { Router } = require('express');
const path = require('path');
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');

const router = Router();
const cm = new CartManager(path.join(__dirname, '..', 'data', 'carts.json'));
const pm = new ProductManager(path.join(__dirname, '..', 'data', 'products.json'));

router.post('/', async (_req, res) => {
  try {
    const cart = await cm.createCart();
    res.status(201).json({ status: 'success', payload: cart });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.get('/:cid', async (req, res) => {
  try {
    const cart = await cm.getById(req.params.cid);
    if (!cart) return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });
    res.json({ status: 'success', payload: cart.products });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const prod = await pm.getById(pid);
    if (!prod) return res.status(404).json({ status: 'error', error: 'Producto no existe' });

    const cart = await cm.addProduct(cid, pid, 1);
    if (!cart) return res.status(404).json({ status: 'error', error: 'Carrito no encontrado' });

    res.status(201).json({ status: 'success', payload: cart });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

module.exports = router;
