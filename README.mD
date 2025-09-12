# API E-commerce - Entrega 2

_Coderhouse_

**Autor:** Wlk Mirko Ivo

## Descripción

API REST para gestionar productos y carritos de compra desarrollada con Node.js y Express. Los datos se almacenan en archivos JSON.

## Instalación

```bash
npm install
npm start
```

Servidor en: `http://localhost:8080`

## Endpoints Implementados

### Productos `/api/products`

- `GET /` - Listar productos
- `GET /:pid` - Obtener producto por ID
- `POST /` - Crear producto
- `PUT /:pid` - Actualizar producto
- `DELETE /:pid` - Eliminar producto

## Características

- IDs autogenerados con UUID
- Validación de campos requeridos
- Persistencia en archivos JSON (`products.json`, `carts.json`)
- Manejo de errores apropiado

## Estructura de Datos

**Producto:**

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "code": "string",
  "price": "number",
  "status": "boolean",
  "stock": "number",
  "category": "string",
  "thumbnails": ["array"]
}
```

## Cómo Probar los Endpoints

### Productos

**Crear un producto:**

```bash
POST http://localhost:8080/api/products/


{
  "title": "iPhone 15 Pro",
  "description": "Smartphone Apple",
  "code": "IPHONE15PRO",
  "price": 999.99,
  "stock": 25,
  "category": "Smartphones"
}
```

**Obtener todos los productos:**

```bash
GET http://localhost:8080/api/products/
```

**Obtener producto por ID:**

```bash
GET http://localhost:8080/api/products/{PID}
```

**Actualizar producto:**

```bash
PUT http://localhost:8080/api/products/{PID}
Content-Type: application/json

{
  "price": 899.99,
  "stock": 30
}
```

**Eliminar producto:**

```bash
DELETE http://localhost:8080/api/products/{PID}
```

## Tecnologías

- Node.js
- Express.js
- File System (JSON)
- Crypto (UUID)
- Socket.IO

## Cómo Probar los Endpoints

### Productos

**Crear un producto:**

```bash
POST http://localhost:8080/api/products/
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "description": "Smartphone Apple con chip A17 Pro",
  "code": "IPHONE15PRO",
  "price": 999.99,
  "stock": 25,
  "category": "Smartphones",
  "thumbnails": ["iphone15_1.jpg", "iphone15_2.jpg"]
}
```

**Obtener todos los productos:**

```bash
GET http://localhost:8080/api/products/
```

**Obtener producto por ID:**

```bash
GET http://localhost:8080/api/products/{PRODUCT_ID}
```

**Actualizar producto:**

```bash
PUT http://localhost:8080/api/products/{PRODUCT_ID}
Content-Type: application/json

{
  "title": "iPhone 15 Pro Max",
  "price": 1199.99,
  "stock": 30
}
```

**Eliminar producto:**

```bash
DELETE http://localhost:8080/api/products/{PRODUCT_ID}
```
