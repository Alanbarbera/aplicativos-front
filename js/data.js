// data.js - UNIFICADO - Con registro de usuarios Y datos de ejemplo
console.log('🔄 Cargando DataHelper unificado...');

const DataHelper = {
    // ==================== INICIALIZACIÓN ====================
    init() {
        if (!localStorage.getItem('portalRiegoData')) {
            const datosIniciales = {
                usuarios: [
                    {
                        id: 1,
                        username: 'cliente1',
                        password: '1234',
                        nombre: 'Juan Pérez',
                        email: 'juan@ejemplo.com',
                        telefono: '+5491112345678',
                        direccion: 'Calle Falsa 123',
                        fechaRegistro: new Date().toISOString()
                    },
                    {
                        id: 2,
                        username: 'maria2024',
                        password: '1234',
                        nombre: 'María García',
                        email: 'maria@ejemplo.com',
                        telefono: '+5491122334455',
                        direccion: 'Av. Siempre Viva 742',
                        fechaRegistro: new Date().toISOString()
                    }
                ],
                pedidos: [
                    {
                        id: 1001,
                        usuarioId: 1,
                        tipoProyecto: 'residencial',
                        descripcion: 'Instalación de sistema de riego para jardín trasero de 100m²',
                        items: [
                            { productoId: 1, nombre: 'Aspersor Rotativo 360°', cantidad: 8, precioUnitario: 45.50 },
                            { productoId: 2, nombre: 'Tubería PVC 1/2"', cantidad: 50, precioUnitario: 12.80 },
                            { productoId: 3, nombre: 'Válvula Solenoide', cantidad: 2, precioUnitario: 89.90 }
                        ],
                        subtotal: 925.20,
                        impuestos: 194.29,
                        total: 1119.49,
                        estado: 'completado',
                        fecha: new Date('2024-01-15').toISOString(),
                        numeroSeguimiento: 'SEG1001',
                        notas: 'Cliente solicita instalación los fines de semana'
                    },
                    {
                        id: 1002,
                        usuarioId: 1,
                        tipoProyecto: 'comercial',
                        descripcion: 'Sistema de riego para parque empresarial',
                        items: [
                            { productoId: 4, nombre: 'Controlador Programable', cantidad: 1, precioUnitario: 245.00 },
                            { productoId: 5, nombre: 'Filtro de Agua', cantidad: 1, precioUnitario: 156.75 },
                            { productoId: 2, nombre: 'Tubería PVC 1/2"', cantidad: 100, precioUnitario: 12.80 }
                        ],
                        subtotal: 1681.75,
                        impuestos: 353.17,
                        total: 2034.92,
                        estado: 'en-proceso',
                        fecha: new Date('2024-02-01').toISOString(),
                        numeroSeguimiento: 'SEG1002',
                        notas: 'Esperando aprobación municipal'
                    },
                    {
                        id: 1003,
                        usuarioId: 1,
                        tipoProyecto: 'residencial',
                        descripcion: 'Reparación de sistema existente en jardín delantero',
                        items: [
                            { productoId: 6, nombre: 'Aspersor de Spray', cantidad: 4, precioUnitario: 32.25 },
                            { productoId: 7, nombre: 'Tubería PE 3/4"', cantidad: 10, precioUnitario: 18.40 }
                        ],
                        subtotal: 305.00,
                        impuestos: 64.05,
                        total: 369.05,
                        estado: 'pendiente',
                        fecha: new Date('2024-02-10').toISOString(),
                        numeroSeguimiento: 'SEG1003'
                    }
                ],
                presupuestos: [
                    {
                        id: 2001,
                        usuarioId: 1,
                        tipoProyecto: 'residencial',
                        areaRiego: 120,
                        descripcion: 'Presupuesto para sistema de riego automático completo con controlador programable y sensores de lluvia',
                        estado: 'aprobado',
                        montoEstimado: 2850.00,
                        fechaSolicitud: new Date('2024-01-10').toISOString(),
                        fechaRespuesta: new Date('2024-01-12').toISOString(),
                        observaciones: 'Incluye instalación y garantía de 1 año'
                    },
                    {
                        id: 2002,
                        usuarioId: 1,
                        tipoProyecto: 'agricola',
                        areaRiego: 5000,
                        descripcion: 'Sistema de riego por goteo para cultivo de maíz en campo abierto',
                        estado: 'pendiente',
                        montoEstimado: 12500.00,
                        fechaSolicitud: new Date('2024-02-05').toISOString(),
                        fechaRespuesta: null,
                        observaciones: 'Presupuesto sujeto a estudio de terreno'
                    }
                ],
                consultas: [
                    {
                        id: 3001,
                        usuarioId: 1,
                        asunto: 'Consulta sobre mantenimiento preventivo',
                        mensaje: '¿Cada cuánto tiempo debo realizar mantenimiento al sistema de riego?',
                        estado: 'respondida',
                        respuesta: 'Recomendamos mantenimiento cada 6 meses para óptimo funcionamiento.',
                        fechaCreacion: new Date('2024-01-08').toISOString(),
                        fechaRespuesta: new Date('2024-01-09').toISOString()
                    },
                    {
                        id: 3002,
                        usuarioId: 1,
                        asunto: 'Problema con presión de agua',
                        mensaje: 'El sistema tiene baja presión en los aspersores del sector norte.',
                        estado: 'respondida',
                        respuesta: 'Podría ser obstrucción en filtros o válvula defectuosa.',
                        fechaCreacion: new Date('2024-02-03').toISOString(),
                        fechaRespuesta: new Date('2024-02-04').toISOString()
                    }
                ],
                productos: [
                    { id: 1, nombre: 'Aspersor Rotativo 360°', precio: 45.50, categoria: 'aspersores', stock: 50 },
                    { id: 2, nombre: 'Tubería PVC 1/2"', precio: 12.80, categoria: 'tuberias', stock: 200 },
                    { id: 3, nombre: 'Válvula Solenoide', precio: 89.90, categoria: 'valvulas', stock: 30 },
                    { id: 4, nombre: 'Controlador Programable', precio: 245.00, categoria: 'controladores', stock: 15 },
                    { id: 5, nombre: 'Filtro de Agua', precio: 156.75, categoria: 'filtros', stock: 25 },
                    { id: 6, nombre: 'Aspersor de Spray', precio: 32.25, categoria: 'aspersores', stock: 75 },
                    { id: 7, nombre: 'Tubería PE 3/4"', precio: 18.40, categoria: 'tuberias', stock: 150 }
                ],
                calificacionesSoporte: [
                    {
                        id: 4001,
                        usuarioId: 1,
                        usuarioNombre: 'Juan Pérez',
                        canal: 'whatsapp',
                        calificacion: 5,
                        comentario: 'Excelente atención, muy rápidos en responder',
                        fecha: new Date('2024-01-05').toISOString()
                    }
                ],
                usuarioActual: null
            };
            this.guardarDatos(datosIniciales);
            console.log('✅ Datos de ejemplo cargados correctamente');
        } else {
            console.log('✅ Datos existentes encontrados');
        }
    },

    // ==================== MÉTODOS BÁSICOS ====================
    guardarDatos(datos) {
        localStorage.setItem('portalRiegoData', JSON.stringify(datos));
    },

    obtenerDatos() {
        return JSON.parse(localStorage.getItem('portalRiegoData') || '{}');
    },

    // ==================== MÉTODOS DE USUARIOS ====================
    registrarUsuario(usuarioData) {
        console.log('📝 Intentando registrar usuario:', usuarioData);
        
        const datos = this.obtenerDatos();
        
        // Inicializar array de usuarios si no existe
        if (!datos.usuarios) {
            datos.usuarios = [];
        }

        // Verificar si el usuario ya existe
        const usuarioExistente = datos.usuarios.find(user => 
            user.username === usuarioData.username || user.email === usuarioData.email
        );
        
        if (usuarioExistente) {
            throw new Error('El usuario o email ya está registrado');
        }

        // Crear nuevo usuario
        const nuevoUsuario = {
            id: Date.now(),
            username: usuarioData.username,
            password: usuarioData.password,
            nombre: usuarioData.nombre,
            email: usuarioData.email,
            telefono: usuarioData.telefono || '',
            direccion: usuarioData.direccion || '',
            fechaRegistro: new Date().toISOString()
        };

        datos.usuarios.push(nuevoUsuario);
        this.guardarDatos(datos);
        
        console.log('✅ Usuario registrado exitosamente:', nuevoUsuario);
        return nuevoUsuario;
    },

    validarLogin(username, password) {
        const datos = this.obtenerDatos();
        const usuarios = datos.usuarios || [];
        
        const usuario = usuarios.find(user => 
            user.username === username && user.password === password
        );
        
        return usuario || null;
    },

    // ==================== MÉTODOS DE SESIÓN ====================
    setUsuarioActual(usuario) {
        const datos = this.obtenerDatos();
        datos.usuarioActual = usuario;
        this.guardarDatos(datos);
    },

    getUsuarioActual() {
        const datos = this.obtenerDatos();
        return datos.usuarioActual || null;
    },

    logout() {
        const datos = this.obtenerDatos();
        datos.usuarioActual = null;
        this.guardarDatos(datos);
    },

    // ==================== MÉTODOS DE DATOS ====================
    getPedidos() {
        const usuarioActual = this.getUsuarioActual();
        if (!usuarioActual) return [];
        
        const pedidos = this.obtenerDatos().pedidos || [];
        return pedidos.filter(pedido => pedido.usuarioId === usuarioActual.id);
    },

    getPresupuestos() {
        const usuarioActual = this.getUsuarioActual();
        if (!usuarioActual) return [];
        
        const presupuestos = this.obtenerDatos().presupuestos || [];
        return presupuestos.filter(presupuesto => presupuesto.usuarioId === usuarioActual.id);
    },

    getConsultas() {
        const usuarioActual = this.getUsuarioActual();
        if (!usuarioActual) return [];
        
        const consultas = this.obtenerDatos().consultas || [];
        return consultas.filter(consulta => consulta.usuarioId === usuarioActual.id);
    },

    getProductos() {
        return this.obtenerDatos().productos || [];
    },

    getCalificacionesSoporte() {
        return this.obtenerDatos().calificacionesSoporte || [];
    },

    // ==================== MÉTODOS PARA GUARDAR ====================
    crearPedido(pedidoData) {
        const datos = this.obtenerDatos();
        const usuarioActual = this.getUsuarioActual();
        
        if (!datos.pedidos) datos.pedidos = [];
        
        const nuevoPedido = {
            id: Date.now(),
            usuarioId: usuarioActual.id,
            ...pedidoData,
            fecha: new Date().toISOString(),
            estado: 'pendiente',
            numeroSeguimiento: 'SEG' + Date.now()
        };

        datos.pedidos.push(nuevoPedido);
        this.guardarDatos(datos);
        return nuevoPedido;
    },

    crearPresupuesto(presupuestoData) {
        const datos = this.obtenerDatos();
        const usuarioActual = this.getUsuarioActual();
        
        if (!datos.presupuestos) datos.presupuestos = [];
        
        const nuevoPresupuesto = {
            id: Date.now(),
            usuarioId: usuarioActual.id,
            ...presupuestoData,
            fechaSolicitud: new Date().toISOString(),
            estado: 'pendiente'
        };

        datos.presupuestos.push(nuevoPresupuesto);
        this.guardarDatos(datos);
        return nuevoPresupuesto;
    },

    crearConsulta(consultaData) {
        const datos = this.obtenerDatos();
        const usuarioActual = this.getUsuarioActual();
        
        if (!datos.consultas) datos.consultas = [];
        
        const nuevaConsulta = {
            id: Date.now(),
            usuarioId: usuarioActual.id,
            ...consultaData,
            fechaCreacion: new Date().toISOString(),
            estado: 'abierta'
        };

        datos.consultas.push(nuevaConsulta);
        this.guardarDatos(datos);
        return nuevaConsulta;
    },

    crearCalificacion(calificacionData) {
        const datos = this.obtenerDatos();
        const usuarioActual = this.getUsuarioActual();
        
        if (!datos.calificacionesSoporte) datos.calificacionesSoporte = [];
        
        const nuevaCalificacion = {
            id: Date.now(),
            usuarioId: usuarioActual.id,
            usuarioNombre: usuarioActual.nombre,
            ...calificacionData,
            fecha: new Date().toISOString()
        };

        datos.calificacionesSoporte.push(nuevaCalificacion);
        this.guardarDatos(datos);
        return nuevaCalificacion;
    },

    // ==================== MÉTODOS DE BÚSQUEDA ====================
    getPedidoById(id) {
        const pedidos = this.getPedidos();
        return pedidos.find(pedido => pedido.id === id);
    },

    getProductoById(id) {
        const productos = this.getProductos();
        return productos.find(producto => producto.id === id);
    },

    // ==================== MÉTODOS ADICIONALES ====================
    getMaterialesFaltantes() {
        const pedidos = this.getPedidos();
        const materialesFaltantes = [];
        
        pedidos.forEach(pedido => {
            if (pedido.estado === 'en-proceso') {
                // Simular materiales faltantes para pedidos en proceso
                pedido.items.forEach(item => {
                    if (item.cantidad > 5) { // Ejemplo: si pide más de 5 unidades
                        materialesFaltantes.push({
                            pedidoId: pedido.id,
                            productoId: item.productoId,
                            productoNombre: item.nombre,
                            cantidadFaltante: Math.ceil(item.cantidad * 0.2), // 20% faltante
                            observaciones: 'En reposición'
                        });
                    }
                });
            }
        });
        
        return materialesFaltantes;
    },

    getUsuarios() {
        return this.obtenerDatos().usuarios || [];
    },

    // ==================== ESTADÍSTICAS ====================
    getEstadisticas() {
        const pedidos = this.getPedidos();
        const presupuestos = this.getPresupuestos();
        const consultas = this.getConsultas();

        return {
            pedidosActivos: pedidos.filter(p => p.estado === 'en-proceso').length,
            pedidosCompletados: pedidos.filter(p => p.estado === 'completado').length,
            presupuestosPendientes: presupuestos.filter(p => p.estado === 'pendiente').length,
            consultasAbiertas: consultas.filter(c => c.estado === 'abierta').length
        };
    },

    // ==================== FORMATEADORES ====================
    formatearFecha(fechaISO) {
        if (!fechaISO) return 'Fecha no disponible';
        try {
            const fecha = new Date(fechaISO);
            return fecha.toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (error) {
            return 'Fecha inválida';
        }
    },

    formatearPrecio(precio) {
        if (isNaN(precio)) return '$0.00';
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS'
        }).format(precio);
    },

    // ==================== RESET DATOS ====================
    resetDatos() {
        localStorage.removeItem('portalRiegoData');
        this.init();
        console.log('✅ Datos reseteados');
    }
};

// Inicializar inmediatamente
DataHelper.init();

// Hacer disponible globalmente
window.DataHelper = DataHelper;

console.log('✅ DataHelper UNIFICADO cargado correctamente');
console.log('👥 Usuarios:', DataHelper.getUsuarios().length);
console.log('📦 Pedidos ejemplo:', DataHelper.getPedidos().length);
console.log('💰 Presupuestos ejemplo:', DataHelper.getPresupuestos().length);