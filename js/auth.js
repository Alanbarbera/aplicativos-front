// auth.js - Sistema completo de autenticación - VERSIÓN ACTUALIZADA
document.addEventListener('DOMContentLoaded', function() {
    console.log('Auth.js cargado - DataHelper disponible:', typeof DataHelper !== 'undefined');
    inicializarAuth();
});

function inicializarAuth() {
    console.log('Inicializando autenticación...');
    
    // Verificar si DataHelper está disponible
    if (typeof DataHelper === 'undefined') {
        console.error('ERROR: DataHelper no está definido');
        mostrarErrorAuth('Error del sistema. Por favor recarga la página.');
        return;
    }

    // Verificar si ya hay una sesión activa
    const usuarioActual = DataHelper.getUsuarioActual();
    if (usuarioActual) {
        console.log('Sesión activa encontrada:', usuarioActual.nombre);
        mostrarApp(usuarioActual);
        return;
    }

    // Configurar eventos iniciales
    configurarEventosLogin();
}

function configurarEventosLogin() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
        console.log('Evento de login configurado');
    }

    // Configurar evento para el botón "Crear Cuenta" - CORREGIDO
    document.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'crearCuentaBtn') {
            e.preventDefault();
            mostrarRegistro();
        }
        
        // También manejar el botón por texto
        if (e.target && e.target.textContent.includes('Crear Cuenta Nueva')) {
            e.preventDefault();
            mostrarRegistro();
        }
    });
}

// Función global para mostrar registro - VERSIÓN CORREGIDA
window.mostrarRegistro = function() {
    console.log('Mostrando formulario de registro...');
    
    const loginContainer = document.querySelector('.login-container');
    if (!loginContainer) {
        console.error('No se encontró el contenedor de login');
        return;
    }

    const registroHTML = `
        <div class="login-box">
            <h1>🌱 Crear Cuenta</h1>
            <h2>Portal del Cliente - Sistema de Riego</h2>
            <form id="registroForm">
                <div class="form-group">
                    <label>Nombre Completo *</label>
                    <input type="text" id="nombreRegistro" required placeholder="Ej: Juan Pérez">
                </div>
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" id="emailRegistro" required placeholder="ejemplo@correo.com">
                </div>
                <div class="form-group">
                    <label>Teléfono</label>
                    <input type="tel" id="telefonoRegistro" placeholder="+54 11 1234-5678">
                </div>
                <div class="form-group">
                    <label>Dirección</label>
                    <input type="text" id="direccionRegistro" placeholder="Calle Falsa 123">
                </div>
                <div class="form-group">
                    <label>Nombre de Usuario *</label>
                    <input type="text" id="usernameRegistro" required placeholder="min. 4 caracteres">
                </div>
                <div class="form-group">
                    <label>Contraseña *</label>
                    <input type="password" id="passwordRegistro" required minlength="4" placeholder="min. 4 caracteres">
                </div>
                <button type="submit" class="btn btn-success" style="width: 100%;">
                    🎉 Crear Cuenta
                </button>
                <button type="button" class="btn btn-secondary" onclick="mostrarLogin()" 
                        style="margin-top: 10px; width: 100%;">
                    ← Volver al Login
                </button>
            </form>
        </div>
    `;
    
    loginContainer.innerHTML = registroHTML;

    // Configurar el nuevo formulario - CORREGIDO
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            registrarUsuario();
        });
    }
};

// Función global para mostrar login
window.mostrarLogin = function() {
    console.log('Mostrando formulario de login...');
    
    const loginContainer = document.querySelector('.login-container');
    if (!loginContainer) {
        console.error('No se encontró el contenedor de login');
        return;
    }

    const loginHTML = `
        <div class="login-box">
            <h1>🌱 Portal del Cliente</h1>
            <h2>Sistema de Riego</h2>
            <form id="loginForm">
                <div class="form-group">
                    <label>Usuario</label>
                    <input type="text" id="username" required autocomplete="username" placeholder="Tu nombre de usuario">
                </div>
                <div class="form-group">
                    <label>Contraseña</label>
                    <input type="password" id="password" required autocomplete="current-password" placeholder="Tu contraseña">
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">
                    🔑 Iniciar Sesión
                </button>
            </form>
            <div style="text-align: center; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" id="crearCuentaBtn" style="width: 100%;">
                    📝 Crear Cuenta Nueva
                </button>
            </div>
            <p class="demo-info">
                Usuario demo: <strong>cliente1</strong> / Pass: <strong>1234</strong>
            </p>
        </div>
    `;
    
    loginContainer.innerHTML = loginHTML;

    // Re-configurar eventos
    configurarEventosLogin();
};

// Función para manejar login
function handleLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    if (!usernameInput || !passwordInput) {
        mostrarAlertaAuth('Error: Campos no encontrados', 'error');
        return;
    }

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        mostrarAlertaAuth('Por favor completa todos los campos', 'error');
        return;
    }

    console.log('Intentando login con usuario:', username);

    try {
        const usuario = DataHelper.validarLogin(username, password);
        
        if (usuario) {
            DataHelper.setUsuarioActual(usuario);
            mostrarApp(usuario);
            mostrarAlertaAuth('¡Bienvenido ' + usuario.nombre + '!', 'success');
        } else {
            mostrarAlertaAuth('Usuario o contraseña incorrectos', 'error');
        }
    } catch (error) {
        console.error('Error en login:', error);
        mostrarAlertaAuth('Error del sistema: ' + error.message, 'error');
    }
}

// Función para registrar usuario
function registrarUsuario() {
    const nombreInput = document.getElementById('nombreRegistro');
    const emailInput = document.getElementById('emailRegistro');
    const usernameInput = document.getElementById('usernameRegistro');
    const passwordInput = document.getElementById('passwordRegistro');

    if (!nombreInput || !emailInput || !usernameInput || !passwordInput) {
        mostrarAlertaAuth('Error: Campos no encontrados', 'error');
        return;
    }

    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Validaciones básicas
    if (!nombre || !email || !username || !password) {
        mostrarAlertaAuth('Por favor completa todos los campos obligatorios (*)', 'error');
        return;
    }

    if (username.length < 4) {
        mostrarAlertaAuth('El nombre de usuario debe tener al menos 4 caracteres', 'error');
        return;
    }

    if (password.length < 4) {
        mostrarAlertaAuth('La contraseña debe tener al menos 4 caracteres', 'error');
        return;
    }

    if (!validarEmail(email)) {
        mostrarAlertaAuth('Por favor ingresa un email válido', 'error');
        return;
    }

    const usuarioData = {
        nombre: nombre,
        email: email,
        telefono: document.getElementById('telefonoRegistro')?.value || '',
        direccion: document.getElementById('direccionRegistro')?.value || '',
        username: username,
        password: password
    };

    console.log('Registrando usuario:', usuarioData);

    try {
        const nuevoUsuario = DataHelper.registrarUsuario(usuarioData);
        DataHelper.setUsuarioActual(nuevoUsuario);
        mostrarApp(nuevoUsuario);
        mostrarAlertaAuth('¡Cuenta creada exitosamente! Bienvenido ' + nuevoUsuario.nombre, 'success');
    } catch (error) {
        console.error('Error en registro:', error);
        mostrarAlertaAuth(error.message, 'error');
    }
}

// Función para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para mostrar la aplicación - ACTUALIZADA CON PERFIL
// En auth.js - MODIFICA la función mostrarApp
function mostrarApp(usuario) {
    const loginScreen = document.getElementById('loginScreen');
    const appContainer = document.getElementById('appContainer');
    const userNameDisplay = document.getElementById('userNameDisplay');

    if (!loginScreen || !appContainer) {
        console.error('Elementos de la app no encontrados');
        return;
    }

    loginScreen.style.display = 'none';
    appContainer.classList.add('active');
    
    if (userNameDisplay) {
        userNameDisplay.textContent = usuario.nombre;
    }

    console.log('Aplicación mostrada para:', usuario.nombre);
    
    // ✅ REINICIALIZAR DROPDOWN DESPUÉS DEL LOGIN
    setTimeout(() => {
        if (typeof reinicializarDropdown === 'function') {
            reinicializarDropdown();
            console.log('✅ Dropdown reinicializado después del login');
        }
    }, 500);
    
    // Inicializar la aplicación principal con un pequeño delay
    setTimeout(() => {
        try {
            if (typeof inicializarApp === 'function') {
                inicializarApp();
                console.log('Aplicación principal inicializada correctamente después del login');
            }
        } catch (error) {
            console.error('Error al inicializar app:', error);
        }
    }, 500);
    
    // Inicializar menú móvil
    if (typeof initMobileMenu === 'function') {
        setTimeout(() => {
            try {
                initMobileMenu();
                console.log('Menú móvil inicializado');
            } catch (error) {
                console.error('Error al inicializar menú móvil:', error);
            }
        }, 200);
    }

    // Inicializar sistema de perfil - NUEVO
    setTimeout(() => {
        try {
            if (typeof inicializarPerfil === 'function') {
                inicializarPerfil();
                console.log('Sistema de perfil inicializado correctamente');
            }
        } catch (error) {
            console.error('Error al inicializar perfil:', error);
        }
    }, 300);

    // Llamar a onLoginSuccess si existe
    if (typeof onLoginSuccess === 'function') {
        setTimeout(onLoginSuccess, 400);
    }
}

// Logout global - VERSIÓN MEJORADA
window.logout = function() {
    console.log('Cerrando sesión...');
    
    try {
        // Obtener información del usuario para el mensaje
        const usuario = DataHelper.getUsuarioActual();
        const nombreUsuario = usuario ? usuario.nombre : '';
        
        DataHelper.logout();
        
        const appContainer = document.getElementById('appContainer');
        const loginScreen = document.getElementById('loginScreen');
        
        if (appContainer) {
            appContainer.classList.remove('active');
        }
        
        if (loginScreen) {
            loginScreen.style.display = 'flex';
            mostrarLogin();
        }
        
        // Mostrar mensaje de despedida personalizado
        if (nombreUsuario) {
            mostrarAlertaAuth(`¡Hasta pronto, ${nombreUsuario}! Sesión cerrada correctamente.`, 'info');
        } else {
            mostrarAlertaAuth('Sesión cerrada correctamente', 'info');
        }
        
        // Limpiar cualquier modal abierto
        cerrarModal('modalAlert');
        
    } catch (error) {
        console.error('Error en logout:', error);
        mostrarAlertaAuth('Error al cerrar sesión', 'error');
    }
};

// Función auxiliar para mostrar alertas en auth
function mostrarAlertaAuth(mensaje, tipo = 'info') {
    console.log('Alerta Auth:', tipo, mensaje);
    
    // Intentar usar el sistema de alertas existente
    if (typeof mostrarAlertaInterna === 'function') {
        mostrarAlertaInterna(mensaje, tipo);
        return;
    }

    // Si no existe, crear alerta temporal
    const alerta = document.createElement('div');
    alerta.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideInRight 0.3s ease;
    `;
    
    // Estilos según el tipo
    if (tipo === 'success') {
        alerta.style.background = '#28a745';
    } else if (tipo === 'error') {
        alerta.style.background = '#dc3545';
    } else if (tipo === 'warning') {
        alerta.style.background = '#ffc107';
        alerta.style.color = '#212529';
    } else {
        alerta.style.background = '#17a2b8';
    }
    
    alerta.textContent = mensaje;
    document.body.appendChild(alerta);
    
    // Agregar animación CSS si no existe
    if (!document.querySelector('#auth-alert-styles')) {
        const styles = document.createElement('style');
        styles.id = 'auth-alert-styles';
        styles.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Auto-eliminar después de 4 segundos
    setTimeout(() => {
        alerta.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (alerta.parentNode) {
                alerta.parentNode.removeChild(alerta);
            }
        }, 300);
    }, 4000);
}

// Función para mostrar errores críticos
function mostrarErrorAuth(mensaje) {
    const errorHTML = `
        <div class="login-container">
            <div class="login-box" style="border: 2px solid #dc3545;">
                <h1 style="color: #dc3545;">⚠️ Error del Sistema</h1>
                <p style="color: #666; text-align: center; margin: 20px 0;">${mensaje}</p>
                <button onclick="location.reload()" class="btn btn-primary" style="width: 100%;">
                    🔄 Recargar Página
                </button>
                <div style="margin-top: 15px; padding: 15px; background: #f8f9fa; border-radius: 5px;">
                    <small style="color: #666;">
                        Si el error persiste, contacta al soporte técnico.
                    </small>
                </div>
            </div>
        </div>
    `;
    
    const existingContainer = document.querySelector('.login-container');
    if (existingContainer) {
        existingContainer.innerHTML = errorHTML;
    } else {
        document.body.innerHTML = errorHTML;
    }
}

// Función para resetear la aplicación (útil para desarrollo)
window.resetearApp = function() {
    if (confirm('¿Estás seguro de que quieres resetear toda la aplicación? Se perderán todos los datos.')) {
        // Limpiar datos de perfil
        const usuario = DataHelper.getUsuarioActual();
        if (usuario) {
            localStorage.removeItem(`avatar_${usuario.id}`);
            localStorage.removeItem(`biografia_${usuario.id}`);
        }
        
        // Limpiar datos principales
        localStorage.removeItem('portalRiegoData');
        location.reload();
    }
};

// Función para ver estado actual (debug)
window.verEstadoAuth = function() {
    console.log('=== ESTADO AUTH ===');
    console.log('DataHelper disponible:', typeof DataHelper !== 'undefined');
    console.log('Usuario actual:', DataHelper ? DataHelper.getUsuarioActual() : 'No disponible');
    console.log('Usuarios registrados:', DataHelper ? DataHelper.getUsuarios().length : 'No disponible');
    console.log('LocalStorage data:', localStorage.getItem('portalRiegoData'));
    
    // Mostrar también datos de perfil
    const usuario = DataHelper.getUsuarioActual();
    if (usuario) {
        console.log('Avatar guardado:', localStorage.getItem(`avatar_${usuario.id}`) ? 'Sí' : 'No');
        console.log('Biografía guardada:', localStorage.getItem(`biografia_${usuario.id}`) ? 'Sí' : 'No');
    }
};

// Función para cerrar modal genérico
function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Hacer funciones disponibles globalmente
window.mostrarRegistro = mostrarRegistro;
window.mostrarLogin = mostrarLogin;
window.handleLogin = handleLogin;
window.registrarUsuario = registrarUsuario;
window.validarEmail = validarEmail;
window.mostrarApp = mostrarApp;
window.mostrarAlertaAuth = mostrarAlertaAuth;
window.mostrarErrorAuth = mostrarErrorAuth;
window.cerrarModal = cerrarModal;

console.log('✅ auth.js cargado correctamente con integración de perfil');