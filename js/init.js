// init.js - Inicialización rápida del perfil
console.log('🚀 Inicializando perfil...');

function initPerfilRapido() {
    const profileBtn = document.getElementById('profileBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    if (!profileBtn || !dropdownMenu) {
        console.log('⏳ Esperando elementos del perfil...');
        setTimeout(initPerfilRapido, 500);
        return;
    }
    
    console.log('✅ Elementos del perfil encontrados');
    
    // Configurar evento del botón
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        
        console.log('🎯 Botón de perfil clickeado');
        const isActive = this.parentElement.classList.contains('active');
        
        // Toggle activo
        this.parentElement.classList.toggle('active');
        
        // Cargar datos si se abre
        if (!isActive) {
            cargarDatosPerfilRapido();
        }
    });
    
    // Cerrar al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.profile-dropdown')) {
            profileBtn.parentElement.classList.remove('active');
        }
    });
    
    // Prevenir cierre al hacer clic dentro del dropdown
    dropdownMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    console.log('✅ Perfil inicializado correctamente');
}

function cargarDatosPerfilRapido() {
    const usuario = DataHelper.getUsuarioActual();
    if (!usuario) return;
    
    console.log('📥 Cargando datos del perfil para:', usuario.nombre);
    
    // Actualizar información
    const userNameDisplay = document.getElementById('userNameDisplay');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (userNameDisplay) userNameDisplay.textContent = usuario.nombre;
    if (profileName) profileName.textContent = usuario.nombre;
    if (profileEmail) profileEmail.textContent = usuario.email;
    
    // Cargar avatar si existe
    const avatarData = localStorage.getItem(`avatar_${usuario.id}`);
    const avatarImage = document.getElementById('avatarImage');
    const placeholder = document.querySelector('.avatar-placeholder');
    
    if (avatarData && avatarImage && placeholder) {
        avatarImage.src = avatarData;
        avatarImage.style.display = 'block';
        placeholder.style.display = 'none';
    }
    
    // Configurar subida de avatar
    const avatarUpload = document.getElementById('avatarUpload');
    if (avatarUpload) {
        avatarUpload.onchange = function(e) {
            if (e.target.files && e.target.files[0]) {
                manejarSubidaAvatar(e.target.files[0]);
            }
        };
    }
}

// Inicializar cuando esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPerfilRapido);
} else {
    initPerfilRapido();
}

// También inicializar después del login
setTimeout(initPerfilRapido, 2000);