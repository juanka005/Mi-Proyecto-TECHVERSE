// Base de datos de productos simulada con imágenes reales
const productos = [
    { 
        id: 1, 
        nombre: "MacBook Pro M2 - Space Gray", 
        precio: 1499.99, 
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 2, 
        nombre: "Logitech MX Master 3S Mouse", 
        precio: 99.50, 
        img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 3, 
        nombre: "Teclado Mecánico Keychron K2", 
        precio: 125.00, 
        img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 4, 
        nombre: "Monitor Dell UltraSharp 27\" 4K", 
        precio: 450.00, 
        img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 5, 
        nombre: "Sony WH-1000XM5 Headphones", 
        precio: 348.00, 
        img: "https://images.unsplash.com/photo-1618366712277-72162602688b?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 6, 
        nombre: "Apple Watch Series 9", 
        precio: 399.00, 
        img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=400&auto=format&fit=crop" 
    }
];

let carrito = [];

// Inicialización: Cargar productos en el grid
const grid = document.getElementById('productos-grid');

function cargarProductos() {
    productos.forEach(p => {
        grid.innerHTML += `
            <div class="producto-card">
                <img src="${p.img}" alt="${p.nombre}">
                <div class="producto-info">
                    <h3>${p.nombre}</h3>
                    <p class="precio">$${p.precio.toFixed(2)}</p>
                    <button class="btn-add" onclick="agregarAlCarrito(${p.id})">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        `;
    });
}

// Lógica del Carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    actualizarInterfazCarrito();
    
    // Pequeña animación de feedback al icono del carrito
    const icon = document.querySelector('.cart-icon');
    icon.style.transform = 'scale(1.2)';
    setTimeout(() => icon.style.transform = 'scale(1)', 200);
}

function actualizarInterfazCarrito() {
    // Actualizar contador
    document.getElementById('cart-count').innerText = carrito.length;
    
    // Actualizar items en el sidebar
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = "";
    let total = 0;
    
    if (carrito.length === 0) {
        itemsDiv.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">Tu carrito está vacío</p>';
    } else {
        carrito.forEach((item, index) => {
            total += item.precio;
            itemsDiv.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.nombre}">
                    <div class="cart-item-info">
                        <h4>${item.nombre}</h4>
                        <p>$${item.precio.toFixed(2)}</p>
                    </div>
                    <button class="btn-remove" onclick="eliminarDelCarrito(${index})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        });
    }
    
    // Actualizar total
    document.getElementById('cart-total').innerText = total.toFixed(2);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

// Abrir/Cerrar Carrito Lateral
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

// Flujo de Checkout
function showCheckout() {
    if (carrito.length === 0) {
        alert("¡Tu carrito está vacío! Agrega algunos productos primero.");
        return;
    }
    toggleCart(); // Cerrar carrito
    // Ocultar tienda y mostrar checkout
    document.querySelector('.hero').classList.add('hidden');
    document.getElementById('productos-grid').classList.add('hidden');
    document.getElementById('checkout-section').classList.remove('hidden');
}

// Simulación de Pago y Generación de Ticket
document.getElementById('payment-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simular procesamiento de pago
    const btn = e.target.querySelector('button');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
    btn.disabled = true;
    
    setTimeout(() => {
        // Ocultar checkout y mostrar ticket
        document.getElementById('checkout-section').classList.add('hidden');
        document.getElementById('ticket-container').classList.remove('hidden');
        generarTicketVisual();
    }, 2000);
});

// Generación de Ticket Térmico Profesional
function generarTicketVisual() {
    const ticketItemsDiv = document.getElementById('ticket-items');
    const ticketTotalSpan = document.getElementById('ticket-total');
    const ticketDateSpan = document.getElementById('ticket-date');
    const ticketInvoiceSpan = document.getElementById('ticket-invoice-num');
    
    ticketItemsDiv.innerHTML = "";
    let total = 0;
    
    carrito.forEach(item => {
        total += item.precio;
        // Formateo estilo ticket térmico ( Cant. | Descripción | Precio )
        ticketItemsDiv.innerHTML += `
            <div class="ticket-item-row">
                <span>1</span>
                <span>${item.nombre.substring(0, 18)}...</span>
                <span>$${item.precio.toFixed(2)}</span>
            </div>
        `;
    });
    
    ticketTotalSpan.innerText = total.toFixed(2);
    ticketDateSpan.innerText = new Date().toLocaleString('es-DO');
    // Generar número de factura aleatorio simulado
    ticketInvoiceSpan.innerText = 'B01' + Math.floor(100000 + Math.random() * 900000);
}

// Iniciar cargando los productos
cargarProductos();