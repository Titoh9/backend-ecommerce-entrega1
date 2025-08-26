const fs = require('fs').promises;
const path = require('path');

class ProductManager {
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

  _sanitizeNew(payload) {
    const { title, description, code, price, stock, category, status = true, thumbnails = [] } = payload || {};
    const required = { title, description, code, price, stock, category };
    const missing = Object.entries(required).filter(([,v]) => v == null).map(([k]) => k);
    if (missing.length) {
      const err = new Error(`Faltan campos: ${missing.join(', ')}`);
      err.status = 400; throw err;
    }
    return {
      title: String(title),
      description: String(description),
      code: String(code),
      price: Number(price),
      stock: Number(stock),
      category: String(category),
      status: Boolean(status),
      thumbnails: Array.isArray(thumbnails) ? thumbnails.map(String) : []
    };
  }

  async getAll() { return this._read(); }
  async getById(id) {
    const data = await this._read();
    return data.find(p => String(p.id) === String(id)) || null;
  }

  async create(payload) {
    const data = await this._read();
    const nextId = data.length ? Math.max(...data.map(p => Number(p.id))) + 1 : 1;
    const toInsert = { id: nextId, ...this._sanitizeNew(payload) };
    if (data.some(p => p.code === toInsert.code)) {
      const err = new Error('El "code" ya existe'); err.status = 400; throw err;
    }
    data.push(toInsert);
    await this._write(data);
    return toInsert;
  }

  async update(id, payload) {
    const data = await this._read();
    const i = data.findIndex(p => String(p.id) === String(id));
    if (i === -1) return null;

    const { id: _ignore, ...rest } = payload || {};
    const allowed = ['title','description','code','price','status','stock','category','thumbnails'];
    const updates = {};
    for (const k of allowed) if (k in rest) updates[k] = rest[k];

    const updated = { ...data[i], ...updates };
    if ('price' in updates) updated.price = Number(updated.price);
    if ('stock' in updates) updated.stock = Number(updated.stock);
    if ('status' in updates) updated.status = Boolean(updated.status);
    if ('thumbnails' in updates) {
      updated.thumbnails = Array.isArray(updated.thumbnails) ? updated.thumbnails.map(String) : [];
    }

    data[i] = updated;
    await this._write(data);
    return updated;
  }

  async delete(id) {
    const data = await this._read();
    const newData = data.filter(p => String(p.id) !== String(id));
    if (newData.length === data.length) return false;
    await this._write(newData);
    return true;
  }
}

module.exports = ProductManager;
