// ============================================
// PEDIDOS.JS - Gestión de pedidos (integrado con backend)
// ============================================

let productosSeleccionados = [];

// ============================================
// SINCRONIZAR ESTADO CON BACKEND
// ============================================
async function sincronizarEstadoConBackend(pedido) {
    if (!pedido.idPresupuesto) return pedido;

    try {
        const resp = await fetch(`http://localhost:8080/api/presupuestos/${pedido.idPresupuesto}`);
        if (!resp.ok) return pedido;

        const data = await resp.json();
        if (!data.estado) return pedido;

        const nuevoEstado = data.estado.toLowerCase();

        if (pedido.estado !== nuevoEstado) {
            pedido.estado = nuevoEstado;
            console.log(`🔄 Estado sincronizado para pedido #${pedido.id}: ${nuevoEstado}`);

            // Actualizar en almacenamiento local
            if (typeof DataHelper.actualizarEstadoPedido === 'function') {
                DataHelper.actualizarEstadoPedido(pedido.id, nuevoEstado);
            } else if (typeof DataHelper.obtenerDatos === 'function' && typeof DataHelper.guardarDatos === 'function') {
                const datos = DataHelper.obtenerDatos();
                if (datos && Array.isArray(datos.pedidos)) {
                    const idx = datos.pedidos.findIndex(p => p.id === pedido.id);
                    if (idx !== -1) {
                        datos.pedidos[idx].estado = nuevoEstado;
                        datos.pedidos[idx].idPresupuesto = pedido.idPresupuesto;
                        DataHelper.guardarDatos(datos);
                    }
                }
            }
        }
    } catch (e) {
        console.error("Error sincronizando estado con backend:", e);
    }

    return pedido;
}

// ============================================
// RENDERIZAR PEDIDOS
// ============================================
async function renderizarPedidos() {
    const pedidos = DataHelper.getPedidos();
    const tbody = document.getElementById('pedidosTable');

    if (!tbody) {
        console.error('No se encontró la tabla de pedidos');
        return;
    }

    tbody.innerHTML = '';

    if (!pedidos || pedidos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No hay pedidos registrados</td></tr>';
        return;
    }

    for (let pedido of pedidos) {
        // 🔥 sincronizar estado real desde el backend (Facturado / Pendiente)
        pedido = await sincronizarEstadoConBackend(pedido);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${pedido.id}</td>
            <td>${DataHelper.formatearFecha(pedido.fecha)}</td>
            <td><span class="status-badge status-${pedido.estado}">${pedido.estado.toUpperCase()}</span></td>
            <td>${(pedido.descripcion || '').substring(0, 60)}...</td>
            <td>${pedido.items ? pedido.items.length : 0} productos</td>
            <td>${DataHelper.formatearPrecio(pedido.total || 0)}</td>
            <td>
                <button class="action-btn btn-view" onclick="verDetallePedido(${pedido.id})">Ver</button>
                
                ${
                    pedido.estado === 'pendiente'
                        ? `<button class="action-btn btn-danger" onclick="cancelarPedido(${pedido.id})">Cancelar</button>`
                        : ''
                }

                ${
                    pedido.idPresupuesto
                        ? `<button class="action-btn btn-pdf" onclick="descargarFactura(${pedido.idPresupuesto})">Factura PDF</button>`
                        : ''
                }
            </td>
        `;
        tbody.appendChild(tr);
    }
}


// ============================================
// FILTRAR PEDIDOS
// ============================================
function filtrarPedidos() {
    const searchInput = document.getElementById('searchPedidos');
    const tbody = document.getElementById('pedidosTable');
    const pedidos = DataHelper.getPedidos();

    if (!tbody || !searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();

    const filtrados = pedidos.filter(p =>
        p.id.toString().includes(searchTerm) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(searchTerm)) ||
        (p.estado && p.estado.toLowerCase().includes(searchTerm))
    );

    tbody.innerHTML = '';

    if (filtrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No se encontraron pedidos</td></tr>';
        return;
    }

    filtrados.forEach(pedido => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${pedido.id}</td>
            <td>${DataHelper.formatearFecha(pedido.fecha)}</td>
            <td><span class="status-badge status-${pedido.estado}">${pedido.estado.toUpperCase()}</span></td>
            <td>${(pedido.descripcion || '').substring(0, 60)}...</td>
            <td>${pedido.items ? pedido.items.length : 0} productos</td>
            <td>${DataHelper.formatearPrecio(pedido.total || 0)}</td>
            <td>
                <button class="action-btn btn-view" onclick="verDetallePedido(${pedido.id})">Ver</button>
                ${
                    pedido.estado === 'pendiente'
                        ? `<button class="action-btn btn-danger" onclick="cancelarPedido(${pedido.id})">Cancelar</button>`
                        : ''
                }
                ${
                    pedido.estado === 'facturado' && pedido.idPresupuesto
                        ? `<button class="action-btn btn-pdf" onclick="descargarFactura(${pedido.idPresupuesto})">Factura PDF</button>`
                        : ''
                }
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ============================================
// VER DETALLE DE PEDIDO
// ============================================
function verDetallePedido(pedidoId) {
    const pedido = DataHelper.getPedidoById(pedidoId);

    if (!pedido) {
        mostrarAlertaInterna('Pedido no encontrado', 'error');
        return;
    }

    const modal = document.getElementById('modalDetallePedido');
    const contenidoEl = document.getElementById('detallePedidoContent');

    if (!modal || !contenidoEl) {
        alert(`Pedido #${pedido.id}\n${pedido.descripcion || ''}`);
        return;
    }

    let html = `
        <div class="detalle-section">
            <h4>Información del Pedido</h4>
            <div class="detalle-info">
                <p><strong>ID:</strong> #${pedido.id}</p>
                <p><strong>Fecha:</strong> ${DataHelper.formatearFecha(pedido.fecha)}</p>
                <p><strong>Estado:</strong> <span class="status-badge status-${pedido.estado}">${pedido.estado.toUpperCase()}</span></p>
                <p><strong>Tipo de proyecto:</strong> ${pedido.tipoProyecto || '-'}</p>
                <p><strong>Descripción:</strong> ${pedido.descripcion || '-'}</p>
                <p><strong>Notas:</strong> ${pedido.notas || '-'}</p>
            </div>
        </div>
        <div class="detalle-section">
            <h4>Productos</h4>
    `;

    if (pedido.items && pedido.items.length > 0) {
        html += '<ul class="detalle-productos">';
        pedido.items.forEach(item => {
            html += `
                <li>
                    <span>${item.nombre}</span>
                    <span>Cantidad: ${item.cantidad}</span>
                    <span>Precio unitario: ${DataHelper.formatearPrecio(item.precioUnitario)}</span>
                    <span>Subtotal: ${DataHelper.formatearPrecio(item.cantidad * item.precioUnitario)}</span>
                </li>
            `;
        });
        html += '</ul>';
    } else {
        html += '<p style="color:#666;">Este pedido no tiene productos asociados.</p>';
    }

    html += `
        </div>
        <div class="detalle-section">
            <p class="detalle-total"><strong>Total:</strong> ${DataHelper.formatearPrecio(pedido.total || 0)}</p>
        </div>
    `;

    contenidoEl.innerHTML = html;
    modal.classList.add('active');
}

function cerrarModalPedido() {
    const modal = document.getElementById('modalDetallePedido');
    if (modal) modal.classList.remove('active');
}

// ============================================
// CANCELAR PEDIDO
// ============================================
function cancelarPedido(pedidoId) {
    const confirmar = confirm('¿Estás seguro de que querés cancelar este pedido?');
    if (!confirmar) return;

    if (typeof DataHelper.actualizarEstadoPedido === 'function') {
        DataHelper.actualizarEstadoPedido(pedidoId, 'cancelado');
    } else {
        const datos = DataHelper.obtenerDatos();
        const index = datos.pedidos.findIndex(p => p.id === pedidoId);
        if (index !== -1) {
            datos.pedidos[index].estado = 'cancelado';
            DataHelper.guardarDatos(datos);
        }
    }

    renderizarPedidos();
    if (typeof actualizarDashboardCompleto === 'function') {
        actualizarDashboardCompleto();
    }
}

// ============================================
// MANEJAR NUEVO PEDIDO
// ============================================
function handleNuevoPedido(e) {
    e.preventDefault();

    const tipoProyectoEl = document.getElementById('tipoProyecto');
    const descripcionEl = document.getElementById('descripcionProyecto');
    const notasEl = document.getElementById('notasPedido');

    const tipoProyecto = tipoProyectoEl ? tipoProyectoEl.value : '';
    const descripcion = descripcionEl ? descripcionEl.value : '';
    const notas = notasEl ? notasEl.value : '';

    if (!tipoProyecto || !descripcion) {
        mostrarAlertaInterna('Por favor completá al menos el tipo de proyecto y la descripción.', 'error');
        return;
    }

    if (!productosSeleccionados || productosSeleccionados.length === 0) {
        mostrarAlertaInterna('Agregá al menos un producto al pedido.', 'error');
        return;
    }

    const subtotal = productosSeleccionados.reduce(
        (sum, item) => sum + item.cantidad * item.precioUnitario,
        0
    );
    const impuestos = subtotal * 0.21;
    const total = subtotal + impuestos;

    const pedidoData = {
        tipoProyecto,
        descripcion,
        notas,
        items: [...productosSeleccionados],
        subtotal,
        impuestos,
        total,
        estado: 'pendiente',
        fecha: new Date().toISOString()
    };

    console.log('Creando nuevo pedido desde front:', pedidoData);

    enviarPresupuestoAlBackend(pedidoData)
        .then(data => {
            console.log('Respuesta backend al crear presupuesto:', data);

            let idPresupuesto = null;
            if (data) {
                idPresupuesto =
                    data.id ??
                    data.idPresupuesto ??
                    data.presupuestoId ??
                    data.id_presupuesto;
            }

            if (idPresupuesto != null) {
                pedidoData.idPresupuesto = idPresupuesto;
                console.log('Vinculando pedido con idPresupuesto =', idPresupuesto);
            } else {
                console.warn('No se encontró id de presupuesto en la respuesta del backend');
            }

            DataHelper.crearPedido(pedidoData);

            const form = document.getElementById('nuevoPedidoForm');
            if (form) form.reset();

            productosSeleccionados = [];
            renderizarProductosSeleccionados();

            renderizarPedidos();
            if (typeof actualizarDashboardCompleto === 'function') {
                actualizarDashboardCompleto();
            }

            mostrarAlertaInterna('Pedido creado y presupuesto enviado correctamente.', 'success');
        })
        .catch(err => {
            console.error('Error al enviar presupuesto al backend:', err);
            mostrarAlertaInterna('Hubo un problema al enviar el presupuesto al servidor.', 'error');
        });
}

// ============================================
// ENVIAR PRESUPUESTO AL BACKEND
// ============================================
function enviarPresupuestoAlBackend(pedido) {
    try {
        const usuario = DataHelper.getUsuarioActual ? DataHelper.getUsuarioActual() : null;

        const dto = {
            clienteId: usuario && usuario.id ? usuario.id : 1,
            descripcion: (pedido.tipoProyecto ? pedido.tipoProyecto + ' - ' : '') + (pedido.descripcion || ''),
            total: pedido.total || 0
        };

        console.log('Enviando DTO al backend:', dto);

        return fetch('http://localhost:8080/api/presupuestos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dto)
        })
        .then(res => {
            if (!res.ok) {
                throw new Error('Error HTTP ' + res.status);
            }
            return res.json().catch(() => null);
        })
        .then(data => {
            console.log('Respuesta del backend al crear presupuesto:', data);
            return data;
        });
    } catch (e) {
        console.error('Error en enviarPresupuestoAlBackend:', e);
        return Promise.reject(e);
    }
}

// ============================================
// RENDERIZAR PRODUCTOS SELECCIONADOS
// ============================================
function renderizarProductosSeleccionados() {
    const container = document.getElementById('productosSeleccionados');
    if (!container) return;

    if (!productosSeleccionados || productosSeleccionados.length === 0) {
        container.innerHTML = '<p style="color:#999;">No hay productos seleccionados</p>';
        return;
    }

    let html = '<ul class="lista-productos-seleccionados">';
    productosSeleccionados.forEach((item, index) => {
        html += `
            <li>
                <span>${item.nombre}</span>
                <span>Cantidad: ${item.cantidad}</span>
                <span>Precio: ${DataHelper.formatearPrecio(item.precioUnitario)}</span>
                <button class="action-btn btn-danger" onclick="eliminarProductoSeleccionado(${index})">Eliminar</button>
            </li>
        `;
    });
    html += '</ul>';

    container.innerHTML = html;
}

// ============================================
// AGREGAR PRODUCTO AL PEDIDO
// ============================================
function agregarProductoAPedido() {
    const select = document.getElementById('productoSelect');
    const cantidadInput = document.getElementById('cantidadProducto');

    if (!select || !cantidadInput) {
        console.error('No se encontraron los campos de producto o cantidad');
        return;
    }

    const productoId = parseInt(select.value);
    const cantidad = parseInt(cantidadInput.value);

    if (!productoId || !cantidad || cantidad <= 0) {
        mostrarAlertaInterna('Seleccioná un producto y una cantidad válida.', 'error');
        return;
    }

    const producto = DataHelper.getProductos().find(p => p.id === productoId);
    if (!producto) {
        mostrarAlertaInterna('Producto no encontrado.', 'error');
        return;
    }

    const existente = productosSeleccionados.find(p => p.productoId === productoId);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        productosSeleccionados.push({
            productoId: producto.id,
            nombre: producto.nombre,
            precioUnitario: producto.precio,
            cantidad
        });
    }

    console.log('Productos seleccionados:', productosSeleccionados);

    renderizarProductosSeleccionados();

    cantidadInput.value = '1';
    select.value = '';
}

function eliminarProductoSeleccionado(index) {
    if (index < 0 || index >= productosSeleccionados.length) return;
    productosSeleccionados.splice(index, 1);
    renderizarProductosSeleccionados();
}

// ============================================
// CARGAR PRODUCTOS EN EL SELECT
// ============================================
function cargarProductosSelect() {
    const select = document.getElementById('productoSelect');
    if (!select) return;

    const productos = DataHelper.getProductos();
    select.innerHTML = '<option value="">Seleccionar producto...</option>';

    productos.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.nombre} - ${DataHelper.formatearPrecio(p.precio)}`;
        select.appendChild(option);
    });
}


