# API E-commerce - Entrega 2
_Coderhouse Backend_

**Autor:** Wlk Mirko Ivo

## Descripción

API REST para gestionar productos con WebSockets en tiempo real, desarrollada con Node.js y Express. Los datos se almacenan en archivos JSON y cuenta con vistas web interactivas.

## Instalación

```bash
npm install
npm start
```

Servidor en: `http://localhost:8080`

## Vistas Web

- **Vista estática**: `http://localhost:8080/`
- **Vista tiempo real**: `http://localhost:8080/realtimeproducts`

## API Endpoints

### Información de la API
```bash
GET /api/
```

### Productos `/api/products`

- `GET /api/products` - Listar todos los productos
- `GET /api/products?limit=5` - Listar productos con límite
- `GET /api/products/:pid` - Obtener producto por ID
- `POST /api/products` - Crear producto
- `PUT /api/products/:pid` - Actualizar producto completo
- `DELETE /api/products/:pid` - Eliminar producto

## Características

- IDs autogenerados con UUID
- Validación de campos requeridos
- Persistencia en archivos JSON (`products.json`)
- WebSockets para actualizaciones en tiempo real
- Integración entre API REST y vistas web
- Manejo de errores apropiado
- Conversión automática de tipos de datos
- Limpieza y sanitización de inputs

## Estructura de Datos

**Producto:**

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string", 
  "code": "string (único)",
  "price": "number",
  "status": "boolean",
  "stock": "number",
  "category": "string",
  "thumbnails": ["array de URLs"]
}
```

**Campos requeridos**: `title`, `description`, `code`, `price`, `stock`, `category`

**Campos opcionales**: `status` (default: true), `thumbnails` (default: [])

## Ejemplos de Uso

### Crear un producto

```bash
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "description": "Smartphone Apple con chip A17 Pro",
  "code": "IPHONE15PRO",
  "price": 999.99,
  "stock": 25,
  "category": "Smartphones",
  "status": true,
  "thumbnails": ["iphone15_1.jpg", "iphone15_2.jpg"]
}
```

**Respuesta exitosa (201):**
```json
{
  "status": "success",
  "message": "Producto creado exitosamente",
  "data": {
    "product": {
      "id": "abc123-def456-ghi789",
      "title": "iPhone 15 Pro",
      "description": "Smartphone Apple con chip A17 Pro",
      "code": "IPHONE15PRO",
      "price": 999.99,
      "stock": 25,
      "category": "Smartphones",
      "status": true,
      "thumbnails": ["iphone15_1.jpg", "iphone15_2.jpg"]
    }
  }
}
```

### Obtener todos los productos

```bash
GET http://localhost:8080/api/products
```

**Respuesta:**
```json
{
  "status": "success",
  "data": {
    "products": [...],
    "total": 10,
    "showing": 10
  }
}
```

### Obtener productos con límite

```bash
GET http://localhost:8080/api/products?limit=3
```

### Obtener producto por ID

```bash
GET http://localhost:8080/api/products/{PRODUCT_ID}
```

### Actualizar producto completo

```bash
PUT http://localhost:8080/api/products/{PRODUCT_ID}
Content-Type: application/json

{
  "title": "iPhone 15 Pro Max Updated",
  "description": "Versión actualizada",
  "code": "IPHONE15PROMAX",
  "price": 1199.99,
  "stock": 30,
  "category": "Smartphones",
  "status": true,
  "thumbnails": ["updated_image.jpg"]
}
```

### Eliminar producto

```bash
DELETE http://localhost:8080/api/products/{PRODUCT_ID}
```

## Pruebas con curl

```bash
# Obtener todos los productos
curl http://localhost:8080/api/products

# Crear producto
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Producto Test",
    "description": "Creado con curl",
    "code": "TEST001",
    "price": 29.99,
    "stock": 10,
    "category": "Testing"
  }'

# Obtener producto específico
curl http://localhost:8080/api/products/[PRODUCT_ID]

# Eliminar producto
curl -X DELETE http://localhost:8080/api/products/[PRODUCT_ID]
```

## Integración con WebSockets

Todos los cambios realizados a través de la API se reflejan automáticamente en la vista de tiempo real.

**Para probar la integración:**
1. Abre `http://localhost:8080/realtimeproducts` en tu navegador
2. Crea un producto usando la API (POST)
3. El producto aparecerá automáticamente en la página web
4. Elimina el producto usando la API (DELETE) 
5. El producto desaparecerá automáticamente de la página

## Códigos de Estado

- `200` OK - Operación exitosa
- `201` Created - Producto creado
- `400` Bad Request - Datos inválidos o faltantes
- `404` Not Found - Producto no encontrado
- `500` Internal Server Error - Error del servidor

## Ejemplos de Errores

### Error 400 - Campos faltantes
```json
{
  "status": "error",
  "message": "Faltan campos requeridos",
  "missing_fields": ["title", "price"]
}
```

### Error 400 - Código duplicado
```json
{
  "status": "error",
  "message": "Ya existe un producto con el código: TEST001"
}
```

### Error 404 - Producto no encontrado
```json
{
  "status": "error",
  "message": "Producto no encontrado"
}
```

## Estructura del Proyecto

```
src/
├── controllers/
│   ├── index.js
│   └── products.controller.js
├── managers/
│   ├── index.js
│   └── product.manager.js
├── routes/
│   ├── index.js
│   ├── views.routes.js (vistas HTML)
│   └── api.routes.js (API REST)
├── sockets/
│   ├── index.js
│   └── product.socket.js
├── public/
│   ├── css/styles.css
│   └── js/index.js
├── template/
│   ├── layouts/main.hbs
│   ├── index.hbs
│   ├── realTimeProducts.hbs
│   └── error.hbs
└── data/
    └── products.json
```

## Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **Socket.IO** - WebSockets en tiempo real
- **Handlebars** - Motor de plantillas
- **Bootstrap 5** - Framework CSS
- **SweetAlert2** - Notificaciones
- **UUID** - Generación de IDs únicos
- **File System** - Persistencia en JSON

## Testing

### Thunder Client (VS Code)
1. Instalar extensión Thunder Client
2. Crear requests individuales:
   - GET `/api/products`
   - POST `/api/products` 
   - GET `/api/products/:id`
   - PUT `/api/products/:id`
   - DELETE `/api/products/:id`

### Variables sugeridas para Thunder Client
- `baseUrl`: `http://localhost:8080/api`
- `productId`: [ID de producto real para testing]

## Validaciones Automáticas

- **Precio**: Convertido a número, debe ser > 0
- **Stock**: Convertido a número, debe ser >= 0
- **Código**: Convertido a mayúsculas, debe ser único
- **Status**: Convertido a boolean
- **Texto**: Limpiado de espacios extra
- **Thumbnails**: Debe ser array (si se proporciona)