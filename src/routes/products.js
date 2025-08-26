const { Router } = require('express');
const path = require('path');
const ProductManager = require('../managers/ProductManager');

const router = Router();
const pm = new ProductManager(path.join(__dirname, '..', 'data', 'products.json'));

router.get('/', async (_req, res) => {
  try {
    const products = await pm.getAll();
    res.json({ status: 'success', payload: products });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.get('/:pid', async (req, res) => {
  try {
    const prod = await pm.getById(req.params.pid);
    if (!prod) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    res.json({ status: 'success', payload: prod });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const created = await pm.create(req.body);
    res.status(201).json({ status: 'success', payload: created });
  } catch (e) {
    res.status(e.status || 500).json({ status: 'error', error: e.message });
  }
});

router.put('/:pid', async (req, res) => {
  try {
    const updated = await pm.update(req.params.pid, req.body);
    if (!updated) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    res.json({ status: 'success', payload: updated });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

router.delete('/:pid', async (req, res) => {
  try {
    const ok = await pm.delete(req.params.pid);
    if (!ok) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
    res.json({ status: 'success', message: 'Producto eliminado' });
  } catch (e) {
    res.status(500).json({ status: 'error', error: e.message });
  }
});

module.exports = router;
