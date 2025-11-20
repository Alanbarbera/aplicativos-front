// dropdown-nuclear.js - VERSIÓN MEJORADA CON REINICIALIZACIÓN
console.log('🎯 Iniciando solución dropdown...');

let dropdownInitialized = false;

function setupDropdown() {
    const btn = document.getElementById('profileBtn');
    
    if (!btn) {
        console.log('⏳ Botón no encontrado, reintentando...');
        setTimeout(setupDropdown, 500);
        return;
    }
    
    // Limpiar eventos anteriores
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    // Configurar nuevo evento
    document.getElementById('profileBtn').onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const container = this.closest('.profile-dropdown');
        const isActive = container.classList.contains('active');
        
        console.log('🎯 Click en perfil - Estado:', isActive ? 'ABIERTO' : 'CERRADO');
        
        // Cerrar otros dropdowns si los hay
        document.querySelectorAll('.profile-dropdown.active').forEach(el => {
            if (el !== container) el.classList.remove('active');
        });
        
        // Alternar este dropdown
        container.classList.toggle('active');
    };
    
    // Cerrar al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.profile-dropdown')) {
            document.querySelectorAll('.profile-dropdown.active').forEach(el => {
                el.classList.remove('active');
            });
        }
    });
    
    dropdownInitialized = true;
    console.log('✅ Dropdown configurado correctamente');
}

// ✅ FUNCIÓN PARA REINICIALIZAR después del login
function reinicializarDropdown() {
    console.log('🔄 Reinicializando dropdown...');
    dropdownInitialized = false;
    setupDropdown();
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    setupDropdown();
});

// También inicializar periódicamente por si acaso
setInterval(() => {
    if (!dropdownInitialized) {
        setupDropdown();
    }
}, 2000);

// Hacer función global para que auth.js pueda llamarla
window.reinicializarDropdown = reinicializarDropdown;
window.setupDropdown = setupDropdown;

console.log('✅ dropdown-nuclear.js cargado');