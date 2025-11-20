// ============================================
// PERFIL.JS - Gestión de perfil de usuario - VERSIÓN AUTOMÁTICA
// ============================================

// Inicializar perfil - VERSIÓN MEJORADA
function inicializarPerfil() {
    console.log('🎯 Inicializando sistema de perfil...');
    
    // Verificar si hay usuario logueado
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) {
        console.log('⚠️ No hay usuario logueado, esperando...');
        return false;
    }
    
    console.log('✅ Usuario detectado:', usuario.nombre);
    configurarDropdownPerfil();
    cargarDatosPerfil();
    return true;
}

// Configurar dropdown del perfil - VERSIÓN MEJORADA
function configurarDropdownPerfil() {
    console.log('🔄 Configurando dropdown del perfil...');

    const profileBtn   = document.getElementById('profileBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (!profileBtn || !dropdownMenu) {
        console.error('❌ Elementos del dropdown no encontrados');
        // Reintentar después de un tiempo
        setTimeout(configurarDropdownPerfil, 500);
        return;
    }

    console.log('✅ Elementos del dropdown encontrados');

    // Toggle dropdown
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();

        const parent = profileBtn.parentElement;
        if (!parent) return; // 🔒 seguridad extra

        const isActive = parent.classList.contains('active');
        console.log('🎯 Botón clickeado - Estado:', isActive ? 'ACTIVO' : 'INACTIVO');

        parent.classList.toggle('active');
    });

    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', function(e) {
        // 🔒 si por algún motivo ya no existe el botón o su padre, salgo
        if (!profileBtn || !profileBtn.parentElement) return;

        if (!e.target.closest('.profile-dropdown')) {
            profileBtn.parentElement.classList.remove('active');
        }
    });

    // Prevenir cierre al hacer clic dentro
    if (dropdownMenu) {  // 🔒 seguridad extra
        dropdownMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Configurar subida de avatar
    const avatarUpload = document.getElementById('avatarUpload');
    if (avatarUpload) {
        avatarUpload.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                manejarSubidaAvatar(e.target.files[0]);
            }
        });
    }

    console.log('✅ Dropdown configurado correctamente');
}


// Cargar datos del perfil
function cargarDatosPerfil() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    console.log('📥 Cargando datos del perfil para:', usuario.nombre);
    
    // Actualizar información en el header
    const userNameDisplay = document.getElementById('userNameDisplay');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (userNameDisplay) userNameDisplay.textContent = usuario.nombre;
    if (profileName) profileName.textContent = usuario.nombre;
    if (profileEmail) profileEmail.textContent = usuario.email;
    
    // ✅ REINICIALIZAR DROPDOWN cuando se cargan datos de perfil
    setTimeout(() => {
        if (typeof reinicializarDropdown === 'function') {
            reinicializarDropdown();
        }
    }, 300);
    
    // Cargar avatar si existe
    const avatarData = localStorage.getItem(`avatar_${usuario.id}`);
    if (avatarData) {
        const avatarImage = document.getElementById('avatarImage');
        if (avatarImage) {
            avatarImage.src = avatarData;
            avatarImage.style.display = 'block';
            const placeholder = document.querySelector('.avatar-placeholder');
            if (placeholder) placeholder.style.display = 'none';
        }
    }
    
    console.log('✅ Datos del perfil cargados');
}

// ============================================
// SISTEMA DE INICIALIZACIÓN AUTOMÁTICA
// ============================================

// Función para verificar y inicializar automáticamente
function autoInicializarPerfil() {
    console.log('🔍 Verificando condiciones para inicializar perfil...');
    
    // Verificar si DataHelper está disponible
    if (typeof DataHelper === 'undefined') {
        console.log('⏳ DataHelper no disponible, reintentando...');
        setTimeout(autoInicializarPerfil, 1000);
        return;
    }
    
    // Verificar si hay usuario logueado
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) {
        console.log('⏳ Esperando usuario...');
        setTimeout(autoInicializarPerfil, 2000);
        return;
    }
    
    // Verificar si el DOM está listo
    if (document.readyState === 'loading') {
        console.log('⏳ DOM aún cargando...');
        setTimeout(autoInicializarPerfil, 500);
        return;
    }
    
    // Verificar si los elementos del dropdown existen
    const profileBtn = document.getElementById('profileBtn');
    if (!profileBtn) {
        console.log('⏳ Esperando elementos del DOM...');
        setTimeout(autoInicializarPerfil, 500);
        return;
    }
    
    console.log('🚀 Todas las condiciones cumplidas, inicializando perfil...');
    inicializarPerfil();
}

// ============================================
// LAS OTRAS FUNCIONES PERMANECEN IGUALES
// (manejarSubidaAvatar, editarPerfil, cambiarBiografia, etc.)
// ============================================

// Manejar subida de avatar
function manejarSubidaAvatar(file) {
    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
        mostrarAlertaInterna('❌ Por favor selecciona una imagen válida', 'error');
        return;
    }
    
    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        mostrarAlertaInterna('❌ La imagen es demasiado grande. Máximo 5MB.', 'error');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        mostrarCropperAvatar(e.target.result);
    };
    
    reader.onerror = function() {
        mostrarAlertaInterna('❌ Error al leer la imagen', 'error');
    };
    
    reader.readAsDataURL(file);
}

// Mostrar cropper de avatar
function mostrarCropperAvatar(imageSrc) {
    // Cerrar dropdown del perfil
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    const modalHTML = `
        <div class="avatar-cropper-modal active" id="avatarCropperModal">
            <div class="cropper-container">
                <h3>📷 Recortar Avatar</h3>
                <p>Selecciona la zona de la imagen para tu avatar</p>
                <img src="${imageSrc}" class="cropper-preview" id="cropperPreview">
                <div class="cropper-actions">
                    <button type="button" class="btn btn-secondary" onclick="cerrarCropper()">Cancelar</button>
                    <button type="button" class="btn btn-danger" onclick="eliminarAvatarDesdeCropper()">🗑️ Eliminar Avatar</button>
                    <button type="button" class="btn btn-primary" onclick="guardarAvatar('${imageSrc}')">💾 Guardar Avatar</button>
                </div>
            </div>
        </div>
    `;
    
    // Remover modal existente si hay uno
    const modalExistente = document.getElementById('avatarCropperModal');
    if (modalExistente) modalExistente.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Cerrar modal al hacer clic fuera
    const modal = document.getElementById('avatarCropperModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) cerrarCropper();
    });
}

// Cerrar cropper
function cerrarCropper() {
    const modal = document.getElementById('avatarCropperModal');
    if (modal) modal.remove();
}

// Eliminar avatar desde el cropper
function eliminarAvatarDesdeCropper() {
    mostrarAlertaInterna(
        '¿Estás seguro de que quieres eliminar tu avatar?', 
        'warning', 
        'Eliminar Avatar',
        function(confirmed) {
            if (confirmed) {
                eliminarAvatar();
                cerrarCropper();
            }
        }
    );
}

// Guardar avatar
function guardarAvatar(imageSrc) {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    try {
        localStorage.setItem(`avatar_${usuario.id}`, imageSrc);
        
        const avatarImage = document.getElementById('avatarImage');
        const placeholder = document.querySelector('.avatar-placeholder');
        
        if (avatarImage) {
            avatarImage.src = imageSrc;
            avatarImage.style.display = 'block';
        }
        if (placeholder) {
            placeholder.style.display = 'none';
        }
        
        cerrarCropper();
        mostrarAlertaInterna('✅ Avatar actualizado correctamente', 'success');
    } catch (error) {
        mostrarAlertaInterna('❌ Error al guardar el avatar', 'error');
    }
}

// Eliminar avatar
function eliminarAvatar() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    try {
        localStorage.removeItem(`avatar_${usuario.id}`);
        
        const avatarImage = document.getElementById('avatarImage');
        const placeholder = document.querySelector('.avatar-placeholder');
        
        if (avatarImage) avatarImage.style.display = 'none';
        if (placeholder) placeholder.style.display = 'block';
        
        mostrarAlertaInterna('🗑️ Avatar eliminado', 'info');
    } catch (error) {
        mostrarAlertaInterna('❌ Error al eliminar el avatar', 'error');
    }
}

// Editar perfil
function editarPerfil() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    const contenido = `
        <div class="profile-form">
            <h3>✏️ Editar Perfil</h3>
            <form id="editarPerfilForm">
                <div class="form-group">
                    <label>Nombre Completo *</label>
                    <input type="text" id="editNombre" value="${usuario.nombre}" required>
                </div>
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" id="editEmail" value="${usuario.email}" required>
                </div>
                <div class="form-group">
                    <label>Teléfono</label>
                    <input type="tel" id="editTelefono" value="${usuario.telefono || ''}" placeholder="+54 11 1234-5678">
                </div>
                <div class="form-group">
                    <label>Dirección</label>
                    <input type="text" id="editDireccion" value="${usuario.direccion || ''}" placeholder="Calle Falsa 123">
                </div>
                <div class="form-group">
                    <label>Nombre de Usuario *</label>
                    <input type="text" id="editUsername" value="${usuario.username}" required>
                </div>
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="cerrarModal('modalAlert')" style="flex: 1;">Cancelar</button>
                    <button type="submit" class="btn btn-success" style="flex: 2;">💾 Guardar Cambios</button>
                </div>
            </form>
        </div>
    `;
    
    mostrarAlertaInterna(contenido, 'info', 'Editar Perfil');
    
    setTimeout(() => {
        const form = document.getElementById('editarPerfilForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                guardarCambiosPerfil();
            });
        }
    }, 100);
}

// Guardar cambios del perfil
function guardarCambiosPerfil() {
    const datos = DataHelper.obtenerDatos();
    const usuarioActual = DataHelper.getUsuarioActual();
    
    if (!usuarioActual) return;
    
    const usuarioIndex = datos.usuarios.findIndex(u => u.id === usuarioActual.id);
    if (usuarioIndex === -1) return;
    
    // Obtener valores del formulario
    const nuevoNombre = document.getElementById('editNombre').value.trim();
    const nuevoEmail = document.getElementById('editEmail').value.trim();
    const nuevoTelefono = document.getElementById('editTelefono').value.trim();
    const nuevaDireccion = document.getElementById('editDireccion').value.trim();
    const nuevoUsername = document.getElementById('editUsername').value.trim();
    
    // Validaciones
    if (!nuevoNombre || !nuevoEmail || !nuevoUsername) {
        mostrarAlertaInterna('❌ Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    // Verificar si el email ya existe
    const emailExistente = datos.usuarios.find(u => u.email === nuevoEmail && u.id !== usuarioActual.id);
    if (emailExistente) {
        mostrarAlertaInterna('❌ Este email ya está registrado por otro usuario', 'error');
        return;
    }
    
    // Verificar si el username ya existe
    const usernameExistente = datos.usuarios.find(u => u.username === nuevoUsername && u.id !== usuarioActual.id);
    if (usernameExistente) {
        mostrarAlertaInterna('❌ Este nombre de usuario ya está en uso', 'error');
        return;
    }
    
    try {
        // Actualizar datos
        datos.usuarios[usuarioIndex].nombre = nuevoNombre;
        datos.usuarios[usuarioIndex].email = nuevoEmail;
        datos.usuarios[usuarioIndex].telefono = nuevoTelefono;
        datos.usuarios[usuarioIndex].direccion = nuevaDireccion;
        datos.usuarios[usuarioIndex].username = nuevoUsername;
        
        DataHelper.setUsuarioActual(datos.usuarios[usuarioIndex]);
        DataHelper.guardarDatos(datos);
        
        cargarDatosPerfil();
        cerrarModal('modalAlert');
        mostrarAlertaInterna('✅ Perfil actualizado correctamente', 'success');
    } catch (error) {
        mostrarAlertaInterna('❌ Error al guardar los cambios', 'error');
    }
}

// Cambiar biografía
function cambiarBiografia() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    const biografiaActual = localStorage.getItem(`biografia_${usuario.id}`) || '';
    
    const contenido = `
        <div class="profile-form">
            <h3>📝 Biografía</h3>
            <div class="form-group">
                <label><strong>Sobre mí</strong></label>
                <textarea id="inputBiografia" rows="6" placeholder="Cuéntanos algo sobre ti..." maxlength="500">${biografiaActual}</textarea>
                <div class="biography-counter" id="bioCounter">${biografiaActual.length}/500 caracteres</div>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="cerrarModal('modalAlert')" style="flex: 1;">Cancelar</button>
                <button type="button" class="btn btn-success" onclick="guardarBiografia()" style="flex: 2;">💾 Guardar Biografía</button>
            </div>
        </div>
    `;
    
    mostrarAlertaInterna(contenido, 'info', 'Mi Biografía');
    
    setTimeout(() => {
        const textarea = document.getElementById('inputBiografia');
        const counter = document.getElementById('bioCounter');
        
        if (textarea && counter) {
            textarea.addEventListener('input', function() {
                const length = this.value.length;
                counter.textContent = `${length}/500 caracteres`;
                counter.classList.toggle('warning', length > 450);
            });
            textarea.focus();
        }
    }, 100);
}

// Guardar biografía
function guardarBiografia() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    const textarea = document.getElementById('inputBiografia');
    if (!textarea) return;
    
    const biografia = textarea.value.substring(0, 500);
    
    try {
        localStorage.setItem(`biografia_${usuario.id}`, biografia);
        cerrarModal('modalAlert');
        mostrarAlertaInterna('✅ Biografía guardada correctamente', 'success');
    } catch (error) {
        mostrarAlertaInterna('❌ Error al guardar la biografía', 'error');
    }
}

// Cambiar contraseña
function cambiarPassword() {
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    const contenido = `
        <div class="profile-form">
            <h3>🔒 Cambiar Contraseña</h3>
            <form id="cambiarPasswordForm">
                <div class="form-group">
                    <label>Contraseña Actual *</label>
                    <input type="password" id="currentPassword" required placeholder="Ingresa tu contraseña actual">
                </div>
                <div class="form-group">
                    <label>Nueva Contraseña *</label>
                    <input type="password" id="newPassword" required minlength="4" placeholder="Mínimo 4 caracteres">
                </div>
                <div class="form-group">
                    <label>Confirmar Nueva Contraseña *</label>
                    <input type="password" id="confirmPassword" required minlength="4" placeholder="Repite la nueva contraseña">
                </div>
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="cerrarModal('modalAlert')" style="flex: 1;">Cancelar</button>
                    <button type="submit" class="btn btn-success" style="flex: 2;">🔄 Cambiar Contraseña</button>
                </div>
            </form>
        </div>
    `;
    
    mostrarAlertaInterna(contenido, 'info', 'Cambiar Contraseña');
    
    setTimeout(() => {
        const form = document.getElementById('cambiarPasswordForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                procesarCambioPassword();
            });
        }
    }, 100);
}

// Procesar cambio de contraseña
function procesarCambioPassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    const usuario = DataHelper.getUsuarioActual();
    
    // Validaciones
    if (!currentPassword || !newPassword || !confirmPassword) {
        mostrarAlertaInterna('❌ Por favor completa todos los campos', 'error');
        return;
    }
    
    if (usuario.password !== currentPassword) {
        mostrarAlertaInterna('❌ La contraseña actual es incorrecta', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        mostrarAlertaInterna('❌ Las contraseñas nuevas no coinciden', 'error');
        return;
    }
    
    if (newPassword.length < 4) {
        mostrarAlertaInterna('❌ La nueva contraseña debe tener al menos 4 caracteres', 'error');
        return;
    }
    
    if (newPassword === currentPassword) {
        mostrarAlertaInterna('❌ La nueva contraseña debe ser diferente a la actual', 'error');
        return;
    }
    
    try {
        const datos = DataHelper.obtenerDatos();
        const usuarioIndex = datos.usuarios.findIndex(u => u.id === usuario.id);
        
        if (usuarioIndex !== -1) {
            datos.usuarios[usuarioIndex].password = newPassword;
            DataHelper.guardarDatos(datos);
            DataHelper.setUsuarioActual(datos.usuarios[usuarioIndex]);
            
            cerrarModal('modalAlert');
            mostrarAlertaInterna('✅ Contraseña cambiada correctamente', 'success');
        }
    } catch (error) {
        mostrarAlertaInterna('❌ Error al cambiar la contraseña', 'error');
    }
}

// Confirmar logout
function confirmarLogout() {
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    mostrarAlertaInterna(
        '¿Estás seguro de que deseas cerrar sesión?<br><br><small style="color: #666;">Serás redirigido a la pantalla de login.</small>', 
        'warning', 
        '🚪 Cerrar Sesión', 
        function(confirmed) {
            if (confirmed) logout();
        }
    );
}

// Ver información completa del perfil
function verPerfilCompleto() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    document.querySelector('.profile-dropdown')?.classList.remove('active');
    
    const biografia = localStorage.getItem(`biografia_${usuario.id}`) || 'No has agregado una biografía aún.';
    const tieneAvatar = localStorage.getItem(`avatar_${usuario.id}`);
    
    const contenido = `
        <div class="profile-completo">
            <div style="text-align: center; margin-bottom: 20px;">
                <div class="profile-avatar" style="margin: 0 auto 15px;">
                    ${tieneAvatar ? 
                        `<img src="${tieneAvatar}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid #667eea;">` : 
                        '<div style="width: 100px; height: 100px; border-radius: 50%; background: #667eea; display: flex; align-items: center; justify-content: center; font-size: 40px; color: white; border: 3px solid #764ba2;">👤</div>'
                    }
                </div>
                <h3>${usuario.nombre}</h3>
                <p style="color: #666;">${usuario.email}</p>
            </div>
            
            <div class="detalle-section">
                <h4>📋 Información Personal</h4>
                <div class="detalle-info">
                    <strong>Usuario:</strong> ${usuario.username}<br>
                    <strong>Teléfono:</strong> ${usuario.telefono || 'No especificado'}<br>
                    <strong>Dirección:</strong> ${usuario.direccion || 'No especificada'}<br>
                    <strong>Miembro desde:</strong> ${DataHelper.formatearFecha(usuario.fechaRegistro)}
                </div>
            </div>
            
            <div class="detalle-section">
                <h4>📝 Sobre Mí</h4>
                <div class="detalle-info" style="background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #667eea;">
                    ${biografia}
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 25px; padding-top: 20px; border-top: 1px solid #eee;">
                <button class="btn btn-primary" onclick="editarPerfil()" style="margin-right: 10px;">✏️ Editar Perfil</button>
                <button class="btn btn-secondary" onclick="cambiarBiografia()">📝 Editar Biografía</button>
            </div>
        </div>
    `;
    
    mostrarAlertaInterna(contenido, 'info', 'Mi Perfil Completo');
}

// ============================================
// INICIALIZACIÓN AUTOMÁTICA
// ============================================

// Iniciar automáticamente cuando se carga la página
console.log('🚀 perfil.js cargado - Iniciando auto-inicialización...');
setTimeout(autoInicializarPerfil, 2000);

// También inicializar cuando cambia la visibilidad de la página (por si acaso)
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        setTimeout(autoInicializarPerfil, 1000);
    }
});

// Hacer funciones disponibles globalmente
window.inicializarPerfil = inicializarPerfil;
window.configurarDropdownPerfil = configurarDropdownPerfil;
window.cargarDatosPerfil = cargarDatosPerfil;
window.manejarSubidaAvatar = manejarSubidaAvatar;
window.mostrarCropperAvatar = mostrarCropperAvatar;
window.cerrarCropper = cerrarCropper;
window.eliminarAvatarDesdeCropper = eliminarAvatarDesdeCropper;
window.guardarAvatar = guardarAvatar;
window.eliminarAvatar = eliminarAvatar;
window.editarPerfil = editarPerfil;
window.guardarCambiosPerfil = guardarCambiosPerfil;
window.cambiarBiografia = cambiarBiografia;
window.guardarBiografia = guardarBiografia;
window.cambiarPassword = cambiarPassword;
window.procesarCambioPassword = procesarCambioPassword;
window.confirmarLogout = confirmarLogout;
window.verPerfilCompleto = verPerfilCompleto;
window.autoInicializarPerfil = autoInicializarPerfil;

console.log('✅ perfil.js completamente cargado - Sistema automático activado');