// Inicializar Socket.io solo si estamos en la página de tiempo real
if (window.location.pathname === '/realtimeproducts') {
    const socket = io();
    
    // Estado de conexión
    let isConnected = false;
    
    // Elementos del DOM
    const productForm = document.getElementById('product-form');
    const productsContainer = document.getElementById('products-container');
    
    // Eventos de conexión
    socket.on('connect', () => {
        isConnected = true;
        console.log('✅ Conectado al servidor');
        showNotification('Conectado al servidor', 'success');
        updateConnectionStatus(true);
        
        // Solicitar productos al conectarse
        socket.emit('get-products');
    });
    
    socket.on('disconnect', () => {
        isConnected = false;
        console.log('❌ Desconectado del servidor');
        showNotification('Desconectado del servidor', 'warning');
        updateConnectionStatus(false);
    });
    
    // Eventos de productos
    socket.on('products-updated', (products) => {
        console.log('📦 Productos actualizados:', products);
        updateProductsList(products);
    });
    
    socket.on('product-added', (data) => {
        console.log('✅ Producto agregado exitosamente');
        showNotification('Producto agregado exitosamente', 'success');
        if (productForm) productForm.reset();
    });
    
    socket.on('product-deleted', (data) => {
        console.log('🗑️ Producto eliminado exitosamente');
        showNotification('Producto eliminado exitosamente', 'success');
    });
    
    socket.on('product-error', (error) => {
        console.error('❌ Error:', error.message);
        showNotification(`Error: ${error.message}`, 'error');
    });
    
    // Manejar formulario de productos
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    // Funciones
    function handleProductSubmit(e) {
        e.preventDefault();
        
        if (!isConnected) {
            showNotification('No hay conexión con el servidor', 'error');
            return;
        }
        
        const formData = {
            title: document.getElementById('title').value.trim(),
            description: document.getElementById('description').value.trim(),
            price: parseFloat(document.getElementById('price').value),
            code: document.getElementById('code').value.trim(),
            stock: parseInt(document.getElementById('stock').value),
            category: document.getElementById('category').value.trim(),
            status: true,
            thumbnails: []
        };
        
        // Validaciones básicas
        if (!formData.title || !formData.description || !formData.code || !formData.category) {
            showNotification('Por favor completa todos los campos', 'warning');
            return;
        }
        
        if (formData.price <= 0 || formData.stock < 0) {
            showNotification('El precio debe ser mayor a 0 y el stock no puede ser negativo', 'warning');
            return;
        }
        
        console.log('📤 Enviando producto:', formData);
        socket.emit('add-product', formData);
    }
    
    function updateProductsList(products) {
        if (!productsContainer) return;
        
        if (products.length === 0) {
            productsContainer.innerHTML = `
                <div class="no-products">
                    <h3>😔 No hay productos disponibles</h3>
                    <p>Agrega el primer producto usando el formulario de arriba.</p>
                </div>
            `;
            return;
        }
        
        const productsHTML = products.map(product => `
            <div class="product-card" data-id="${product.id}">
                <h3 class="product-title">${escapeHtml(product.title)}</h3>
                <p class="product-description">${escapeHtml(product.description)}</p>
                <div class="product-price">$${product.price}</div>
                <div class="product-details">
                    <span class="product-category">${escapeHtml(product.category)}</span>
                    <span class="product-stock">Stock: ${product.stock}</span>
                </div>
                <div class="product-details">
                    <small>Código: ${escapeHtml(product.code)}</small>
                    <small>Status: ${product.status ? '✅ Activo' : '❌ Inactivo'}</small>
                </div>
                <button class="btn btn-danger" onclick="deleteProduct('${product.id}')">
                    🗑️ Eliminar
                </button>
            </div>
        `).join('');
        
        productsContainer.innerHTML = `<div class="products-grid">${productsHTML}</div>`;
    }
    
    function updateConnectionStatus(connected) {
        const statusElement = document.getElementById('connection-status');
        if (statusElement) {
            statusElement.className = connected ? 'status-connected' : 'status-disconnected';
            statusElement.textContent = connected ? '🟢 Conectado' : '🔴 Desconectado';
        }
    }
    
    // Función global para eliminar producto (llamada desde HTML)
    window.deleteProduct = function(productId) {
        if (!isConnected) {
            showNotification('No hay conexión con el servidor', 'error');
            return;
        }
        
        Swal.fire({
            title: '¿Estás seguro?',
            text: "No podrás revertir esta acción",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#e74c3c',
            cancelButtonColor: '#3498db',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                console.log('🗑️ Eliminando producto:', productId);
                socket.emit('delete-product', productId);
            }
        });
    };
}

// Funciones de utilidad
function showNotification(message, type = 'info') {
    const icon = {
        success: 'success',
        error: 'error',
        warning: 'warning',
        info: 'info'
    }[type] || 'info';
    
    Swal.fire({
        icon: icon,
        title: message,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
    });
}

function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Inicialización general
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 Página cargada');
    
    // Agregar indicador de conexión si estamos en tiempo real
    if (window.location.pathname === '/realtimeproducts') {
        const header = document.querySelector('.header .container');
        if (header) {
            header.innerHTML += '<div id="connection-status" class="status-disconnected">🔴 Conectando...</div>';
        }
    }
});