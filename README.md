# Backend - Entrega 1

Servidor Node.js + Express para manejar productos y carritos.

Instalación y ejecución:

1. En la carpeta del proyecto ejecutar:

   npm install

2. Iniciar servidor:

   npm start

El servidor corre en http://localhost:8080 y expone las rutas bajo /api/products y /api/carts.

Endpoints principales:

- Products
  - GET /api/products/ -> lista todos los productos
  - GET /api/products/:pid -> obtiene producto por id
  - POST /api/products/ -> agrega producto (body: title, description, code, price, stock, category, thumbnails (array), status)
  - PUT /api/products/:pid -> actualiza producto (no permite cambiar id)
  - DELETE /api/products/:pid -> elimina producto

- Carts
  - POST /api/carts/ -> crea un carrito (retorna id)
  - GET /api/carts/:cid -> lista productos del carrito
  - POST /api/carts/:cid/product/:pid -> agrega el producto (o incrementa quantity si ya existe)

Persistencia:

Los datos se guardan en data/products.json y data/carts.json (archivo JSON).

Nota: Inicializa git y sube a GitHub cuando quieras. No incluí node_modules en el repositorio.
