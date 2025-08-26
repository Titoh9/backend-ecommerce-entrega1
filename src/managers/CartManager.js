const fs = require('fs').promises;
const path = require('path');

class CartManager {
  constructor(filePath) {
    this.filePath = filePath;
    this._ensureFile();
  }

  async _ensureFile() {
    try { await fs.access(this.filePath); }
    catch {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await fs.writeFile(this.filePath, JSON.stringify([], null, 2));
    }
  }

  async _read() {
    const raw = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(raw);
  }
  async _write(data) { await fs.writeFile(this.filePath, JSON.stringify(data, null, 2)); }

  async createCart() {
    const data = await this._read();
    const nextId = data.length ? Math.max(...data.map(c => Number(c.id))) + 1 : 1;
    const cart = { id: nextId, products: [] };
    data.push(cart);
    await this._write(data);
    return cart;
  }

  async getById(id) {
    const data = await this._read();
    return data.find(c => String(c.id) === String(id)) || null;
  }

  async addProduct(cid, pid, qty = 1) {
    const data = await this._read();
    const i = data.findIndex(c => String(c.id) === String(cid));
    if (i === -1) return null;

    const cart = data[i];
    const j = cart.products.findIndex(p => String(p.product) === String(pid));
    if (j === -1) cart.products.push({ product: String(pid), quantity: Number(qty) || 1 });
    else cart.products[j].quantity += Number(qty) || 1;

    data[i] = cart;
    await this._write(data);
    return cart;
  }
}

module.exports = CartManager;
